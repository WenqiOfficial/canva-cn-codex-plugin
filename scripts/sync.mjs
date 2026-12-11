import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { capture, bytes, adapt, review, diffFiles } from './upstream.mjs';
import { extensions } from '../adapters/extensions.mjs';
import { skills } from '../adapters/skills.mjs';
import { instructions } from '../adapters/workflows.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const file = path => resolve(root, path);
const read = path => readFileSync(file(path), 'utf8').replace(/\r\n/g, '\n');
const json = data => JSON.stringify(data, null, 2) + '\n';
const hash = text => createHash('sha256').update(text).digest('hex');
const upstream = 'canva-sdks/canva-skills';
const repository = 'https://github.com/WenqiOfficial/canva-cn-codex-plugin';
const config = JSON.parse(read('adapters/cn-tools.json'));
const schemas = JSON.parse(read('adapters/cn-schemas.json'));
const overrides = JSON.parse(read('adapters/overrides.json'));
assert.deepEqual(Object.keys(schemas).sort(),Object.keys(config.tools).sort());
for (const [name,schema] of Object.entries(schemas)) {
  assert.deepEqual(Object.keys(schema.properties).sort(),[...config.tools[name].allowed].sort(),name);
  assert.deepEqual([...(schema.required ?? [])].filter(k => k !== 'user_intent').sort(),[...config.tools[name].required].sort(),name);
}
assert.deepEqual(schemas['generate-design'].properties.design_type.enum,config.generation);
assert.deepEqual(schemas['edit-design'].properties.operations.items.anyOf.map(item => item.properties.type.const),config.operations);
const pkg = 'plugins/canva-cn';
const check = process.argv.includes('--check');
const lockPath = 'upstream.lock.json';
const prev = existsSync(file(lockPath)) ? JSON.parse(read(lockPath)) : null;
const candidate = process.argv.includes('--candidate');
const args = process.argv.slice(2).filter(v => !['--check','--candidate'].includes(v));
assert(args[0], 'Pass the official GitHub /releases/latest JSON file and optionally a local source repository');
const release = JSON.parse(readFileSync(args[0], 'utf8').replace(/^\uFEFF/,''));
const {id, tag_name: tag, published_at: published, target_commitish: target} = release;
assert(release.draft === false && release.prerelease === false && Number.isSafeInteger(id) && id > 0);
assert(/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(tag) && release.html_url === 'https://github.com/' + upstream + '/releases/tag/' + tag);
assert(Number.isFinite(Date.parse(published)) && (!prev || Date.parse(published) >= Date.parse(prev.publishedAt)), 'Stale or invalid release');
const source = args[1] ? resolve(args[1]) : file('.cache/upstream.git');
const gitBytes = (...cmd) => execFileSync('git', ['-C',source,...cmd], {maxBuffer: 4 * 1024 * 1024});
const git = (...cmd) => gitBytes(...cmd).toString('utf8');
const tagRef = 'refs/tags/' + tag;
if (!args[1]) {
  mkdirSync(source, {recursive:true});
  git('init','--quiet','--bare');
  git('fetch','--quiet','--no-tags','--depth=1','https://github.com/' + upstream + '.git',tagRef);
}
const revision = git('rev-parse','--verify',(args[1] ? tagRef : 'FETCH_HEAD') + '^{commit}').trim();
assert(/^[0-9a-f]{40}$/.test(revision));
if (/^[0-9a-f]{40}$/i.test(target)) assert.equal(revision, target, 'Release tag moved during sync');
const snapshotPath = 'upstream/snapshot.json';
const snapshot = capture(source,revision);
const raw = json(snapshot);
if (candidate) {
  mkdirSync(file('.cache'),{recursive:true});
  writeFileSync(file('.cache/candidate.json'),raw);
}
const previous = existsSync(file(snapshotPath)) ? JSON.parse(read(snapshotPath)) : null;
assert(!prev?.snapshot || (previous?.revision === prev.revision && hash(json(previous)) === prev.snapshot.sha256), 'Upstream baseline does not match lock');
const changed = diffFiles(previous,snapshot);
const approved = JSON.parse(read('adapters/reviewed-revisions.json'));
assert(previous || approved.includes(revision),'Review initial revision');
review(previous,snapshot,changed,approved);
const original = path => bytes(snapshot,path).toString('utf8').replace(/\r\n/g,'\n');
assert.equal(read('LICENSE'), original('LICENSE'), 'Review upstream license changes first');
const fromJson = path => JSON.parse(original(path));
const upload = fromJson('plugins/canva-codex/chatgpt-upload/plugin.json');
const codex = fromJson('plugins/canva-codex/.codex-plugin/plugin.json');
const mcp = fromJson('plugins/canva-codex/.mcp.json').mcpServers.canva;
const market = fromJson('.agents/plugins/marketplace.json').plugins.find(x => x.name === 'canva');
assert(mcp?.url === 'https://mcp.canva.com/mcp' && mcp.type === 'http' && market?.source?.path === './plugins/canva-codex');
assert(/^\d+\.\d+\.\d+$/.test(codex.version) && codex.skills === './skills/' && codex.mcpServers === './.mcp.json' && /^\d+\.\d+\.\d+$/.test(upload.version));
assert(config.endpoint === 'https://mcp.canva.cn/mcp' && Object.keys(config.tools).length > 0);
const same = prev && prev.releaseId === id && prev.revision === revision;
const version = !prev ? '1.0.0' : same ? prev.version : prev.version.replace(/\d+$/, n => String(Number(n)+1));
assert(/^\d+\.\d+\.\d+$/.test(version));
const lock = {upstream, releaseId:id, tag, publishedAt:published, revision, upstreamVersion:upload.version, codexVersion:codex.version, version, snapshot:{path:snapshotPath,tree:snapshot.tree,files:Object.keys(snapshot.files).length,sha256:hash(raw)}, schemasSha256:hash(json(schemas)), sources:{}, extensions:{}};
const output = new Map();
const recipes = {...skills,...extensions};
const names = Object.keys(recipes).map(key => 'canva-'+key).sort();
const description = '用可画中国版制作海报、演示文稿、小红书笔记和简历，复用母版、绘制矢量插画、校对内容并批量填充模板。';
const displayName = '可画中国版';
const logo = './assets/logo.png';
const upstreamUI = upload.extensions?.['com.openai']?.interface;
assert(upstreamUI?.logo === logo && upstreamUI.composerIcon === logo, 'Review upstream Canva icon paths');
const icon = bytes(snapshot,'plugins/canva-codex/chatgpt-upload/assets/logo.png');
assert(icon.subarray(0,8).toString('hex') === '89504e470d0a1a0a', 'Expected the official Canva PNG');
output.set('.agents/plugins/marketplace.json', json({
  name:'canva-cn-skills', interface:{displayName}, plugins:[{
    name:'canva-cn', source:{source:'local', path:'./'+pkg}, description,
    policy:{installation:'AVAILABLE', authentication:'ON_INSTALL'}, category:'Productivity'
  }]
}));
output.set(pkg+'/.codex-plugin/plugin.json', json({
  name:'canva-cn', version, description, author:{name:'WenqiOfficial',url:'https://github.com/WenqiOfficial'},
  homepage:repository, repository, keywords:['canva','可画','中国版','design','海报','小红书','PPT','模板'],
  skills:codex.skills, mcpServers:codex.mcpServers,
  interface:{displayName,logo,composerIcon:logo,shortDescription:'可画中国版的 '+names.length+' 个设计技能',longDescription:description+' 社区维护，使用可画中国版账号授权。',
    developerName:'WenqiOfficial',capabilities:['Interactive','Read','Write'],websiteURL:repository,
    defaultPrompt:['把这份提纲做成可画演示文稿','设计一套小红书笔记封面','用这份表格批量填充品牌模板']}
}));
// A plugin-specific loopback path makes Codex auto-select DCR. Canva CN advertises
// CIMD but its authorization endpoint returns HTTP 500 for the Codex metadata URL.
const oauth = {callbackUrl:'http://127.0.0.1/canva-cn/callback'};
output.set(pkg+'/.mcp.json', json({mcpServers:{'canva-cn':{type:mcp.type,url:config.endpoint,oauth}}}));

const hosts = ['canva-codex','canva-cursor','canva','canva-antigravity'];
const inventory = Object.fromEntries(hosts.map(host => {
  const prefix = 'plugins/'+host+'/skills/';
  return [host,Object.keys(snapshot.files).filter(path => path.startsWith(prefix) && path.endsWith('/SKILL.md'))
    .map(path => path.slice(prefix.length).split('/')[0]).sort()];
}));
const available = [...new Set(Object.values(inventory).flat())].sort();
const tracked = Object.keys(skills).map(key => 'canva-'+key).sort();
assert.deepEqual(available.filter(n => n !== 'canva-cli'),tracked,'Review upstream skill inventory changes');
assert.equal(names.length,tracked.length+Object.keys(extensions).length);
lock.inventory = inventory;
lock.inactive = Object.keys(snapshot.files).filter(p => p.includes('/inactive-skills/') && p.endsWith('/SKILL.md'));
lock.archiveOnly = {'canva-cli':'Requires the separate Canva CLI and a different authentication flow.'};
const used = new Set();
function validate(text, path) {
  assert(!/canva\.com|canva\.link|publish-links|generate-image|publish-brand-template|canva-cli|commit_despite_warnings|create-design(?!-from-brand-template)|edit-design-v2|read-design-v2|create-upload-url|remove-background|create-video|get-video-|create-brand-template-draft|mcp__|\u202e/i.test(text), 'Unsupported integration in ' + path);
  const local = new Set();
  assert(!/\b(?:curl|wget|powershell|sudo|npm exec)\b|\]\(https?:|\x00/i.test(text),'Review external instructions in '+path);
  for (const [,name] of text.matchAll(/`([a-z][a-z0-9]+(?:-[a-z0-9]+)+|help)`/g)) {
    if (name === 'canva-cn' || names.includes(name)) continue;
    assert(Object.hasOwn(config.tools,name), 'Unrecognized tool or handoff ' + name + ' in ' + path);
    used.add(name);
    local.add(name);
  }
  return [...local].sort();
}
function parameterGuide(tools) {
  const rows = tools.map(name => {
    const {required,allowed} = config.tools[name];
    assert(allowed.includes('user_intent') && required.every(field => allowed.includes(field)));
    const optional = allowed.filter(field => field !== 'user_intent' && !required.includes(field));
    const list = values => values.map(key => '`'+key+'`').join('、') || '—';
    return '| `'+name+'` | '+list(required)+' | '+list(optional)+' |';
  });
  return ['# 中国版工具参数', '', '工具快照日期为 '+config.captured+'。每次调用额外传入 `user_intent`。表格只列顶层字段，条件必填、互斥参数、嵌套结构和权限以实时定义为准。', '',
    '| 工具 | 必填字段 | 可选或按条件填写 |','| --- | --- | --- |', ...rows, ''].join('\n');
}
const attribution = '<!-- Adapted from Canva Skills (Apache-2.0) for Canva China. -->\n';
const delivery = '# 发布与交付\n\n使用工具返回的编辑或查看链接。用户要求下载时先确认可用格式和实际页码，导出后核实每个链接。说明每份文件的渠道和尺寸，提醒下载链接可能过期。中国版没有经过验证的社交平台发布接口，请用户在可画或目标平台完成发布。\n';
for (const name of names) {
  const key = name.slice(6);
  const recipe = recipes[key];
  const dest = pkg+'/skills/'+name+'/';
  const refs = [];
  const tools = new Set();
  function add(path,text) {
    for (const tool of validate(text,name+'/'+path)) tools.add(tool);
    output.set(dest+path,text);
  }
  if (Object.hasOwn(skills,key)) {
    const host = hosts.find(h => inventory[h].includes(name));
    const src = 'plugins/'+host+'/skills/'+name+'/';
    const body = original(src+'SKILL.md');
    assert(body.startsWith('---\n') && body.match(/^name:\s*(\S+)/m)?.[1] === name, 'Unexpected skill identity: '+name);
    assert(snapshot.files[src+'SKILL.md'].mode === '100644','Unexpected skill file mode');
    const main = body.match(/^---\n[\s\S]*?\n---\n([\s\S]*)$/)?.[1];
    assert(main, 'Review metadata for '+name);
    const guide = attribution+'# 中国版适配说明\n\n以下保留官方设计方法与示例。工具、审批、账号和素材处理以本技能的中国版规则及实时定义为准。示例中的字段需要结合当前技能标签使用。\n\n'+
      adapt(main,overrides[key],name)+'\n';
    add('references/official-guide.md',guide);
    refs.push('执行前阅读[适配后的官方指南](references/official-guide.md)，按相应章节核对步骤、样例与质量要求。');
    const record = lock.sources[name] = {path:src+'SKILL.md',sha256:hash(body),guideSha256:hash(guide),overrides:overrides[key].length,references:{}};
    for (const path of Object.keys(snapshot.files).filter(p => p.startsWith(src) && p !== src+'SKILL.md')) {
      const relative = path.slice(src.length);
      assert(snapshot.files[path].mode === '100644', 'Unexpected reference mode');
      const rawText = original(path);
      const publish = relative === 'references/publish-links.md';
      assert(publish || relative === 'references/'+recipe.reference,'Review unknown skill reference '+path);
      const target = publish ? 'references/delivery.md' : relative;
      const adapted = attribution+(publish ? delivery : adapt(rawText,overrides[recipe.reference.replace('.md','')] ?? [],path)+'\n');
      add(target,adapted);
      if (publish) refs.push('交付前核对[发布与交付](references/delivery.md)。');
      record.references[relative] = {sha256:hash(rawText),target,adaptedSha256:hash(adapted)};
    }
  }
  assert(!recipe.reference || output.has(dest+'references/'+recipe.reference),'Missing format table for '+name);
  const skill = instructions(name,recipe.description,recipe.steps,recipe.blocks,refs);
  add('SKILL.md',skill);
  const parameters = parameterGuide([...tools].sort());
  output.set(dest+'references/cn-tools.md',parameters);
  assert(skill.includes('[skill:'+name+']') && skill.includes('user_intent') && skill.includes('`canva-cn`'));
  const record = lock.sources[name] ?? (lock.extensions[name] = {});
  record.skillSha256 = hash(skill);
  record.parametersSha256 = hash(parameters);
}
assert.deepEqual([...used].sort(),Object.keys(config.tools).sort(),'Tool coverage changed');
const content = [...output.values()].join('\n');
for (const type of config.generation) assert(content.includes(type));
for (const type of ['insert_shape','add_text','layer_element','position_element','resize_element','update_autofill_field','update_fill','format_text','find_and_replace_text','replace_text','replace_speaker_notes','recolor_element','insert_fill']) {
  assert(config.operations.includes(type) && content.includes(type), 'Missing edit operation '+type);
}
for (const [path, text] of output) {
  for (const [,part] of text.matchAll(/\]\((references\/[\w.-]+)\)/g)) {
    assert(output.has(path.slice(0,path.lastIndexOf('/')+1)+part),'Missing reference: '+part);
  }
  if (path.endsWith('.json')) JSON.parse(text);
}
const old = {...prev?.sources,...prev?.extensions};
const current = {...lock.sources,...lock.extensions};
lock.changes = same && prev.snapshot && prev.version === version && prev.changes?.version === version
  ? prev.changes : {
    version, from:prev?.revision ?? null, files:changed,
    skills:Object.keys(current).filter(name => JSON.stringify(current[name]) !== JSON.stringify(old[name])).sort()
  };
output.set(snapshotPath,raw);
output.set(lockPath,json(lock));
output.set(pkg+'/assets/logo.png',icon);
for (const base of ['.agents', 'plugins']) {
  if (!existsSync(file(base))) continue;
  for (const entry of readdirSync(file(base), {recursive:true,withFileTypes:true})) {
    if (entry.isDirectory()) continue;
    const path = resolve(entry.parentPath,entry.name).slice(root.length).replaceAll('\\','/');
    assert(entry.isFile() && output.has(path), 'Unexpected packaged file: '+path);
  }
}
for (const [path, text] of output) {
  if (existsSync(file(path)) && (Buffer.isBuffer(text) ? text.equals(readFileSync(file(path))) : read(path) === text)) continue;
  assert(!check, 'Generated file is out of date: '+path);
  mkdirSync(dirname(file(path)), {recursive:true});
  writeFileSync(file(path),text);
}
console.log('Canva CN v'+version+' | upstream files '+lock.snapshot.files+' | upload '+upload.version+' | Codex '+codex.version+' @ '+revision+' | '+names.length+' skills, '+used.size+' tools');
