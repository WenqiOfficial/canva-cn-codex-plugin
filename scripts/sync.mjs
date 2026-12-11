import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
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
const pkg = 'plugins/canva-cn';
const check = process.argv.includes('--check');
const lockPath = 'upstream.lock.json';
const prev = existsSync(file(lockPath)) ? JSON.parse(read(lockPath)) : null;
const args = process.argv.slice(2).filter(v => v !== '--check');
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
const original = path => git('show', revision + ':' + path).replace(/\r\n/g,'\n');
assert.equal(read('LICENSE'), original('LICENSE'), 'Review upstream license changes first');
const fromJson = path => JSON.parse(original(path));
const upload = fromJson('plugins/canva-codex/chatgpt-upload/plugin.json');
const codex = fromJson('plugins/canva-codex/.codex-plugin/plugin.json');
const mcp = fromJson('plugins/canva-codex/.mcp.json').mcpServers.canva;
const market = fromJson('.agents/plugins/marketplace.json').plugins.find(x => x.name === 'canva');
assert(mcp?.url === 'https://mcp.canva.com/mcp' && mcp.type === 'http' && market?.source?.path === './plugins/canva-codex');
assert(codex.skills === './skills/' && codex.mcpServers === './.mcp.json' && /^\d+\.\d+\.\d+$/.test(upload.version));
assert(config.endpoint === 'https://mcp.canva.cn/mcp' && Object.keys(config.tools).length === 30);
const same = prev && prev.releaseId === id && prev.revision === revision;
const version = !prev ? '1.0.0' : same ? prev.version : prev.version.replace(/\d+$/, n => String(Number(n)+1));
assert(/^\d+\.\d+\.\d+$/.test(version));
const lock = {upstream, releaseId:id, tag, publishedAt:published, revision, upstreamVersion:upload.version, codexVersion:codex.version, version, sources:{}};
const output = new Map();
const description = '用可画中国版制作海报、演示文稿、小红书笔记和简历，编辑设计、检查品牌并批量填充模板。';
const displayName = '可画中国版';
const logo = './assets/logo.png';
const upstreamUI = upload.extensions?.['com.openai']?.interface;
assert(upstreamUI?.logo === logo && upstreamUI.composerIcon === logo, 'Review upstream Canva icon paths');
const icon = gitBytes('show', revision + ':plugins/canva-codex/chatgpt-upload/assets/logo.png');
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
  interface:{displayName,logo,composerIcon:logo,shortDescription:'可画中国版的 15 个设计技能',longDescription:description+' 社区维护，使用可画中国版账号授权。',
    developerName:'WenqiOfficial',capabilities:['Interactive','Read','Write'],websiteURL:repository,
    defaultPrompt:['把这份提纲做成可画演示文稿','设计一套小红书笔记封面','用这份表格批量填充品牌模板']}
}));
// A plugin-specific loopback path makes Codex auto-select DCR. Canva CN advertises
// CIMD but its authorization endpoint returns HTTP 500 for the Codex metadata URL.
const oauth = {callbackUrl:'http://127.0.0.1/canva-cn/callback'};
output.set(pkg+'/.mcp.json', json({mcpServers:{'canva-cn':{type:mcp.type,url:config.endpoint,oauth}}}));

// Read tracked blobs at the release commit only. Never execute, install or check out upstream code.
function directories(host) {
  return git('ls-tree','-d','--name-only',revision+':plugins/'+host+'/skills').trim().split(/\r?\n/).sort();
}
const native = directories('canva-codex');
const shared = directories('canva-cursor');
const names = Object.keys(skills).map(key => 'canva-'+key).sort();
assert.equal(names.length,15);
assert.deepEqual([...new Set([...native,...shared])].filter(n => n !== 'canva-cli').sort(),names,'Review upstream skill inventory changes');
assert.equal(native.length,4,'Review Codex distribution changes');
const used = new Set();
function select(text, start, stop, path) {
  const lines = text.split('\n');
  const at = (prefix, min) => {
    const hits = lines.flatMap((line,index) => index >= min && line.startsWith(prefix) ? [index] : []);
    assert(hits.length === 1, path + ' — review changed or ambiguous section: ' + prefix);
    return hits[0];
  };
  const first = at(start,0);
  return lines.slice(first,stop ? at(stop,first+1) : undefined).join('\n').trim();
}
function validate(text, path) {
  assert(!/canva\.com|canva\.link|publish-links|commit_despite_warnings|create-design(?!-from-brand-template)|edit-design-v2|read-design-v2|create-upload-url|remove-background|create-video|get-video-|create-brand-template-draft|mcp__|\u202e/i.test(text), 'Unsupported integration in ' + path);
  const local = new Set();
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
for (const name of names) {
  const recipe = skills[name.slice(6)];
  const host = native.includes(name) ? 'canva-codex' : 'canva-cursor';
  const src = 'plugins/'+host+'/skills/'+name+'/';
  const dest = pkg+'/skills/'+name+'/';
  const body = original(src+'SKILL.md');
  assert(body.startsWith('---\n') && body.match(/^name:\s*(\S+)/m)?.[1] === name, 'Unexpected skill identity: '+name);
  const excerpt = recipe.ranges.map(([a,b]) => select(body,a,b,src)).join('\n\n')
    .replace(/[ \t]+$/gm,'')
    .replaceAll('<design title>', '设计标题').replaceAll('<brand kit name>', '品牌套件名称');
  if (recipe.reference) {
    const path = 'references/'+recipe.reference;
    let reference = original(src+path);
    if (recipe.reference === 'flyer-formats.md') {
      reference = '# Flyer formats\n\n'+select(reference,'## Choosing a size','## Requesting a size',path)+'\n\n'+select(reference,'## Paper sizes',null,path);
    }
    reference = '<!-- Adapted from Canva Skills by WenqiOfficial for Canva China. -->\n'+reference.trim().replace(/[ \t]+$/gm,'')+'\n';
    validate(reference,path);
    output.set(dest+path,reference);
  }
  assert(!/https?:\/\/|<\/?[a-z]+[ >]|!\[|\]\(|<!--|```(?:bash|sh|js|python)|\b(?:curl|wget|powershell|sudo|npm exec)\b/i.test(excerpt), 'Review new link, markup or command in '+name);
  const skill = instructions(name,recipe.description,recipe.steps,recipe.blocks,excerpt)
    .replace('## 操作约束\n', '## 操作约束\n\n调用前按需查阅[中国版工具参数](references/cn-tools.md)。\n');
  output.set(dest+'references/cn-tools.md',parameterGuide(validate(skill,name)));
  assert(skill.includes('[skill:'+name+']') && skill.includes('user_intent') && skill.includes('`canva-cn`'));
  output.set(dest+'SKILL.md',skill);
  lock.sources[name] = {path:src+'SKILL.md', sha256:hash(body), excerptSha256:hash(excerpt)};
}
assert.deepEqual([...used].sort(),Object.keys(config.tools).sort(),'Tool coverage changed');
const content = [...output.values()].join('\n');
for (const type of config.generation) assert(content.includes(type));
for (const type of ['update_autofill_field','update_fill','format_text','find_and_replace_text','replace_text','replace_speaker_notes','recolor_element','insert_fill']) {
  assert(config.operations.includes(type) && content.includes(type), 'Missing edit operation '+type);
}
for (const [path, text] of output) {
  for (const [,part] of text.matchAll(/\]\((references\/[\w.-]+)\)/g)) {
    assert(output.has(path.slice(0,path.lastIndexOf('/')+1)+part),'Missing reference: '+part);
  }
  if (path.endsWith('.json')) JSON.parse(text);
}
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
console.log('Canva CN v'+version+' | upstream '+upload.version+' @ '+revision+' | '+names.length+' skills, '+used.size+' tools');
