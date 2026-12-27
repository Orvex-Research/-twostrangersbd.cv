# Copies the chat engine (calls, matching, safety tools) from the DualStrangers repository and
# puts this site's name, colours and languages on it. Both sites use the same database.
#   python3 scripts/engine.py /path/to/DualStrangers
# Run it after the engine changed there. Never edit the files in assets/js by hand, except i18n.js.
import os,re,shutil,sys
src=os.path.abspath(sys.argv[1]); root=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out=f'{root}/assets'
keep=open(f'{out}/js/i18n.js').read(); own=open(f'{out}/css/own.css').read()
for d in ('js','vendor','fonts'): shutil.rmtree(f'{out}/{d}',ignore_errors=True); shutil.copytree(f'{src}/assets/{d}',f'{out}/{d}')
shutil.rmtree(f'{out}/js/admin'); os.remove(f'{out}/js/ads.js'); open(f'{out}/js/i18n.js','w').write(keep)
os.makedirs(f'{out}/img',exist_ok=True)
for f in ('check.svg','person-a.svg','person-b.svg'): shutil.copy(f'{src}/assets/img/{f}',f'{out}/img/{f}')
shutil.copy(f'{src}/assets/css/site.css',f'{out}/css/site.css'); open(f'{out}/css/own.css','w').write(own)
def ed(name,*pairs):
    p=f'{out}/js/{name}.js'; s=open(p).read()
    for a,b in pairs:
        if a not in s: sys.exit(f'{name}.js changed: cannot find {a[:80]}')
        s=s.replace(a,b)
    open(p,'w').write(s)
# This site has its own colours and logo. The ones chosen in the admin console belong to DualStrangers.
ed('theme',("const [a, g1, g2] = themeColors(value), s","const [a, g1, g2] = ['#006a4e', '#0b9a6d', '#0f7f9c'], s"))
ed('layout',("if (b.brand?.[k] && el)","if (false)"),("import { startMotion } from './motion.js';","import { startMotion } from './motion.js';\nimport './i18n.js';"))
# Visitor counting is off until this site has its own Google Analytics number.
ed('analytics',("const ID = 'G-2213J1TRBK'","const ID = ''"),("live = /(^|\\.)dualstrangers\\.cv$/.test(location.hostname)","live = !!ID && /(^|\\.)twostrangersbd\\.cv$/.test(location.hostname)"))
ed('chat',("[...STARTERS]","[...(starters ?? STARTERS)]"),("const STARTERS =","import { starters } from './i18n.js';\nconst STARTERS ="),("dualstrangers-$","twostrangersbd-$"))
for f in sorted(os.listdir(f'{out}/js')):
    if not f.endswith('.js') or f=='i18n.js': continue
    p=f'{out}/js/{f}'; s=open(p).read().replace('DualStrangers','Two Strangers BD')
    # English pages live under /en/, so links stay in the visitor's language.
    t=re.sub(r"'(/(?:video|text|support|profile|safety|terms|privacy)/)'",r"(LANG_BASE + '\1')",s).replace('`/support/?c=','`${LANG_BASE}/support/?c=')
    if t!=s: t=re.sub(r"((?:^import .*\n)+)",r"\1const LANG_BASE = document.documentElement.lang === 'en' ? '/en' : '';\n",t,count=1,flags=re.M)
    open(p,'w').write(t)
print('Engine copied.')
