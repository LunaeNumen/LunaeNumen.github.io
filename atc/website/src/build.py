#!/usr/bin/env python3
"""Builds the static ATC marketing site: wraps each page body in src/pages with the shared head, header and footer.
Usage: python3 build.py  -> writes ../*.html (the atc/website folder)
Page files start with front matter lines:  key: value  then a line '---'."""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT.parent
PHONE = "1-817-973-5485"
TEL = "+18179735485"
MAIL = "support@agencytoolchest.com"
CAL = "https://calendly.com/quotingedge/agency-tool-chest"
LOGIN = "https://agencytoolchest.com/users/sign_in"
SIGNUP = "https://agencytoolchest.com/onboarding/account/new"
CHROME = "https://chrome.google.com/webstore/detail/coaching-tool/anoincpioepaahlggoeiffopdcjjhfjo"
# Mobile app store links. Until the real links are known, the store buttons point to the mobile app section.
APPSTORE = ""
PLAYSTORE = ""

I = {  # 24px line icons, stroke = currentColor
 "grid": '<svg viewBox="0 0 24 24" fill="none" stroke="#c7b8ff" stroke-width="1.5" stroke-linecap="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>',
 "target": '<svg viewBox="0 0 24 24" fill="none" stroke="#c7b8ff" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.6" fill="#82e6ff" stroke="none"/></svg>',
 "leads": '<svg viewBox="0 0 24 24" fill="none" stroke="#c7b8ff" stroke-width="1.5" stroke-linecap="round"><path d="M3 20h18"/><path d="M6 16V9M11 16V5M16 16v-4M20 16V8"/><circle cx="11" cy="5" r="1.6" fill="#82e6ff" stroke="none"/></svg>',
 "team": '<svg viewBox="0 0 24 24" fill="none" stroke="#c7b8ff" stroke-width="1.5" stroke-linecap="round"><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5"/><path d="M16 5.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1"/></svg>',
 "keep": '<svg viewBox="0 0 24 24" fill="none" stroke="#9ff5d2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 1-2.05-4.95"/><path d="M19 4v4h-4"/><path d="M9 12.5l2 2 3.5-4"/></svg>',
 "pay": '<svg viewBox="0 0 24 24" fill="none" stroke="#c7b8ff" stroke-width="1.5" stroke-linecap="round"><rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5h.01M17.5 14.5h.01"/></svg>',
 "ai": '<svg viewBox="0 0 24 24" fill="none" stroke="#c7b8ff" stroke-width="1.5" stroke-linecap="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 4v-4h0A2 2 0 0 1 4 14z"/><path d="M12 7.5l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z" fill="#82e6ff" stroke="none"/></svg>',
 "chrome": '<svg viewBox="0 0 24 24" fill="none" stroke="#c7b8ff" stroke-width="1.5"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.2"/><path d="M12 8.8h8M9.2 13.6 5 6.6M14.8 13.6 10.6 20.4"/></svg>',
 "arrow": '<svg class="ar" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
 "apple": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.9-.9-3.1-.8c-1.6 0-3.1.9-3.9 2.3-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7 0 0-2.6-1-2.7-4zM14.1 5.6c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>',
 "play": '<svg viewBox="0 0 24 24"><path d="M4.6 2.8 13.8 12l-9.2 9.2c-.4-.2-.6-.6-.6-1.1V3.9c0-.5.2-.9.6-1.1z" fill="#5ab8ff"/><path d="m16.9 8.9-3.1 3.1 3.1 3.1 3.6-2.1c.9-.5.9-1.6 0-2.1z" fill="#ffd37a"/><path d="M4.6 2.8c.3-.2.8-.2 1.2 0l11.1 6.1-3.1 3.1z" fill="#5cf2c0"/><path d="M13.8 12l3.1 3.1-11.1 6.1c-.4.2-.9.2-1.2 0z" fill="#ff8fd0"/></svg>',
 "mobile": '<svg viewBox="0 0 24 24" fill="none" stroke="#c7b8ff" stroke-width="1.5" stroke-linecap="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10.5 18.5h3"/><path d="M9.5 13l2-2.2 1.6 1.4 2.4-3" stroke="#82e6ff"/></svg>',
 "phone": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
}
CHEV = '<svg class="chev" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 1l4 4 4-4"/></svg>'

SUBS = {
 "lead-buying.html": [("lead-buying.html", "Lead Source dashboard"), ("lead-buying.html#hours", "Lead IQ buying hours"), ("lead-buying.html#campaigns", "Campaigns & sub-IDs"), ("lead-buying.html#zip", "ZIP code & audience")],
 "team-performance.html": [("team-performance.html#goals", "Goals & rankings"), ("team-performance.html#alerts", "Sale alerts"), ("team-performance.html#lead-routing", "Leads by producer")],
 "compensation.html": [("compensation.html#plans", "Commission plans"), ("compensation.html#rewrites", "Rewrite audit")],
 "retention.html": [("retention.html#lists", "Renewal and cancellation lists"), ("retention.html#distribution", "Shared across the team"), ("retention.html#care", "Birthdays and reviews")],
 "ai.html": [("ai.html#chat", "AI chat"), ("ai.html#reports", "Scheduled reports"), ("ai.html#calls", "Call analysis"), ("ai.html#ai-pricing", "AI pricing")],
}

def stores(cls="stores"):
    def one(href, ic, small, big):
        if href:
            return f'<a class="store" href="{href}" target="_blank" rel="noopener">{I[ic]}<span><small>{small}</small><b>{big}</b></span></a>'
        # TODO: real store URL not known yet; points to the app section meanwhile
        return f'<a class="store" href="team-performance.html#mobile">{I[ic]}<span><small>{small}</small><b>{big}</b></span></a>'
    return f'<div class="{cls}">' + one(APPSTORE, "apple", "Download on the", "App Store") + one(PLAYSTORE, "play", "Get it on", "Google Play") + '</div>'

SOL = [
 ("lead-buying.html", "leads", "Analytics", "Lead sources, buying hours, campaigns and ZIPs, connected."),
 ("team-performance.html", "team", "Team performance", "Goals, rankings and alerts that coach for you."),
 ("retention.html", "keep", "Retention", "Renewals and cancellations as shared call lists."),
 ("compensation.html", "pay", "Compensation", "Commissions, bonuses and audits, calculated."),
 ("ai.html", "ai", "AI analyst add-on", "Ask your numbers in plain words, get a report by email."),
]

FEATPAGES = ["features.html", "lead-buying.html", "team-performance.html", "retention.html", "compensation.html", "ai.html"]
FNAV = [
 ("Overview", [("features.html", "All features")]),
 ("Leads & campaigns", [("lead-buying.html", "Lead optimization"), ("lead-buying.html#hours", "Best buying hours"), ("lead-buying.html#campaigns", "Campaign optimization"), ("lead-buying.html#zip", "ZIP Code & Audience")]),
 ("Your team", [("team-performance.html", "Staff coaching")]),
 ("In your browser", [("team-performance.html#toolbar", "Chrome extension & toolbar"), (CHROME, "Add to Chrome ↗")]),
 ("Money", [("compensation.html", "Compensation & revenue")]),
 ("Add-on", [("ai.html", "AI analyst"), ("ai.html#ai-pricing", "AI pricing")]),
]

FNAV2 = [
 ("features.html", "grid", "All features", []),
 ("lead-buying.html", "leads", "Analytics", [("#sources", "Lead Source dashboard"), ("#hours", "Lead IQ buying hours"), ("#campaigns", "Campaigns & sub-IDs"), ("#zip", "ZIP code & audience")]),
 ("team-performance.html", "team", "Team performance", [("#goals", "Goals & rankings"), ("#alerts", "Sale alerts"), ("#toolbar", "Chrome toolbar"), ("#mobile", "Mobile app"), ("#lead-routing", "Leads by producer")]),
 ("retention.html", "keep", "Retention", [("#lists", "Call lists"), ("#distribution", "Shared work"), ("#care", "Birthdays & reviews")]),
 ("compensation.html", "pay", "Compensation", [("#plans", "Commission plans"), ("#rewrites", "Rewrite audit")]),
 ("ai.html", "ai", "AI analyst", [("#chat", "AI chat"), ("#reports", "Scheduled reports"), ("#calls", "Call analysis"), ("#ai-pricing", "AI pricing")]),
]

def fnav(active):
    out = ""
    for k, (h, ic, n, subs) in enumerate(FNAV2):
        on = h == active
        num = f'<span class="fn">0{k}</span>' if k else ''
        cls = f' c{k}' if k else ' fall'
        tag = '<span class="atag">Add-on</span>' if h == "ai.html" else ""
        sub = ("<ul>" + "".join(f'<li><a href="{h}{sh}">{sn}</a></li>' for sh, sn in subs) + "</ul>") if (on and subs) else ""
        out += f'<div class="fp{cls}{" on" if on else ""}"><a class="pg" href="{h}"{" aria-current=page" if on else ""}>{num}<span class="ic">{I[ic]}</span><span class="pn">{n}</span>{tag}</a>{sub}</div>'
    return f'''<aside class="fnav f2" aria-label="Features">
 <div class="fin">
  <p class="fl">Features</p>
  {out}
  <div class="fbot">
   <a class="chr" href="{CHROME}" target="_blank" rel="noopener"><span class="ic">{I["chrome"]}</span><span><b>Add to Chrome</b><small>Get the extension</small></span></a>
   <a class="chr" href="team-performance.html#mobile"><span class="ic">{I["mobile"]}</span><span><b>Get the mobile app</b><small>iPhone and Android</small></span></a>
  </div>
 </div>
</aside>
'''

import time
VER = str(int(time.time()))

def head(title, desc, search):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#04051a">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<link rel="icon" href="assets/mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css?v={VER}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="sky" aria-hidden="true"><i></i><i></i><i></i></div><div class="grain" aria-hidden="true"></div>
'''

def header(active):
    items = "".join(f'<div class="mg c{k}"><a class="mh" href="{h}"{" aria-current=page" if h==active else ""}><span class="mn">0{k}</span><span class="mt"><b>{n}</b><span>{d}</span></span></a><ul>' + "".join(f'<li><a href="{sh}">{sn}{I["arrow"]}</a></li>' for sh, sn in SUBS[h]) + '</ul></div>' for k, (h, ic, n, d) in enumerate(SOL, 1))
    sheet = "".join(f'<a class="m" href="{h}">{n} <small>{d.split(".")[0]}</small></a>' for h, ic, n, d in SOL)
    cur = lambda h: ' aria-current="page"' if h == active else ''
    return f'''<header class="nav" id="top">
 <div class="bar">
  <a class="logo" href="index.html" aria-label="Agency Tool Chest home"><img src="assets/logo-white.svg" alt="Agency Tool Chest" width="167" height="20"></a>
  <ul>
   <li class="it"><button id="sol" aria-expanded="false" aria-controls="mega">Features {CHEV}</button></li>
   <li class="it"><a href="pricing.html"{cur("pricing.html")}>Pricing</a></li>
  </ul>
  <div class="acts">
   <a class="tel" href="#contact">Contact &amp; Downloads</a>
   <a class="login" href="{LOGIN}">Log in</a>
   <a class="login" href="{SIGNUP}">Sign up</a>
   <a class="btn p" href="demo.html">Book a demo</a>
  </div>
  <button class="burger" aria-label="Menu" aria-expanded="false"><i></i></button>
 </div>
 <div class="mega glass v2" id="mega">
  <a class="mall2" href="features.html">
   <small>Start here</small>
   <b>All features</b>
   <span>Every dashboard and tool in one place, so you can see the whole Tool Chest at a glance.</span>
   <span class="mk"><i>8</i> dashboards<br><i>8</i> everyday tools<br><i>1</i> AI add-on</span>
   <span class="go">Browse all features {I["arrow"]}</span>
  </a>
  <div class="mcols">{items}</div>
  <div class="mext x2">
   <p class="xk">Apps</p>
   <a class="xr" href="{CHROME}" target="_blank" rel="noopener">
    <span class="ic">{I["chrome"]}</span>
    <span class="xt"><b>Chrome extension</b><small>Quotes, sales and goals right in the browser</small></span>
    <i class="xa" aria-hidden="true">{I["arrow"]}</i>
   </a>
   <div class="xr">
    <span class="ic">{I["mobile"]}</span>
    <span class="xt"><b>Mobile app</b><small>Today's numbers and AI chat on your phone</small></span>
   </div>
   {stores("stores xs")}
   <a class="xv" href="features.html#watch"><span class="pl" aria-hidden="true"></span>Watch feature videos</a>
  </div>
 </div>
</header>
<div class="sheet" aria-label="Menu">
 <a class="m" href="features.html">All features <small>Every dashboard and tool</small></a>
 {sheet}
 <a class="m" href="pricing.html">Pricing <small>Plans and setup</small></a>
 <a class="m" href="{CHROME}" target="_blank" rel="noopener">Chrome extension <small>Add it to Chrome</small></a>
 <a class="m" href="team-performance.html#mobile">Mobile app <small>iPhone and Android</small></a>
 <a class="m" href="{LOGIN}">Log in <small>For customers</small></a>
 <a class="m" href="{SIGNUP}">Sign up <small>Create an account</small></a>
 <a class="btn p lg" href="demo.html">Book a demo {I["arrow"]}</a>
 <p class="ct">Call {PHONE}<br>{MAIL}<br>Mon to Fri, 9 a.m. to 5 p.m. CST</p>
</div>
'''

def final(h, p):
    return f'''<section class="final">
 <div class="ring" aria-hidden="true"></div>
 <div class="wrap">
  <h2 class="h2 rv">{h}</h2>
  <p class="lead rv" data-d="1">{p}</p>
  <div class="cta rv" data-d="2"><a class="btn p lg" href="demo.html">Book a demo {I["arrow"]}</a><a class="btn g lg" href="{SIGNUP}">Sign up now</a></div>
  <p class="small rv" data-d="3" style="margin-top:18px">Or call {PHONE}, Monday to Friday, 9 a.m. to 5 p.m. CST.</p>
 </div>
</section>'''


def footer():
    sol = "".join(f'<li><a href="{h}">{n}</a></li>' for h, ic, n, d in SOL)
    return f'''<footer id="contact">
 <div class="wrap">
  <div class="dl" id="downloads">
   <div class="dlh">
    <p class="dlk">Downloads</p>
    <p class="dlt">At the desk. <em>On the road.</em></p>
   </div>
   <div class="dls">
    <div class="dlg"><p class="dgl">Chrome extension</p><div class="dgb"><a class="store" href="{CHROME}" target="_blank" rel="noopener">{I["chrome"]}<span><small>Add to</small><b>Chrome</b></span></a></div></div>
    <div class="dlg"><p class="dgl">Mobile app</p>{stores("stores dgb")}</div>
   </div>
  </div>
  <div class="top">
   <div><img src="assets/logo-white.svg" alt="Agency Tool Chest" width="200" height="24"><p class="tag">Your agency,<br><span class="grad">finally in focus.</span></p></div>
   <div><h5>Features</h5><ul><li><a href="features.html">All features</a></li>{sol}<li><a href="team-performance.html#toolbar">Chrome extension &amp; toolbar</a></li><li><a href="features.html#watch">Feature videos</a></li></ul></div>
   <div><h5>Company</h5><ul><li><a href="pricing.html">Pricing</a></li><li><a href="demo.html">Book a demo</a></li><li><a href="{SIGNUP}">Sign up</a></li><li><a href="{LOGIN}">Log in</a></li><li><a href="{CHROME}" target="_blank" rel="noopener">Download the Chrome extension</a></li><li><a href="team-performance.html#mobile">Get the mobile app</a></li><li><a href="https://agencytoolchest.com/quick-guide">Quick guide</a></li></ul></div>
   <div><h5>Talk to us</h5><ul><li><a href="tel:{TEL}">{PHONE}</a></li><li><a href="mailto:{MAIL}">{MAIL}</a></li><li>Mon to Fri, 9 a.m. to 5 p.m. CST</li></ul></div>
  </div>
  <div class="bot"><span>© 2026 Agency Tool Chest, LLC</span><nav><a href="https://agencytoolchest.com/terms">Terms of use</a><a href="https://agencytoolchest.com/privacy">Privacy policy</a><a href="https://agencytoolchest.com/donotsellorshare">Do not sell or share my information</a></nav></div>
 </div>
</footer>
<div class="mcta glass"><a class="btn p" href="demo.html">Book a demo</a><a class="btn g call" href="tel:{TEL}" aria-label="Call {PHONE}">{I["phone"]}</a></div>
<script src="assets/site.js?v={VER}"></script>
</body>
</html>
'''

def build():
    for f in sorted((ROOT / "pages").glob("*.html")):
        raw = f.read_text()
        fm, body = raw.split("\n---\n", 1)
        meta = dict(l.split(": ", 1) for l in fm.strip().splitlines())
        for k, v in {"PHONE": PHONE, "TEL": TEL, "MAIL": MAIL, "CAL": CAL, "SIGNUP": SIGNUP, "LOGIN": LOGIN, "CHROME": CHROME, "STORES": stores(), "FINAL": final(meta.get("cta_h", ""), meta.get("cta_p", ""))}.items():
            body = body.replace("{{%s}}" % k, v)
        body = re.sub(r"\{\{p:(\w+)\}\}", lambda m: (ROOT / "partials" / (m.group(1) + ".html")).read_text(), body)
        for k, v in {"PHONE": PHONE, "TEL": TEL, "MAIL": MAIL, "CAL": CAL}.items():
            body = body.replace("{{%s}}" % k, v)
        body = re.sub(r"\{\{i:(\w+)\}\}", lambda m: I[m.group(1)], body)
        if f.name in FEATPAGES:
            html = head(meta["title"], meta["desc"], meta["search"]) + header(f.name) + '<div class="fshell">\n' + fnav(f.name) + '<main id="main">\n' + body + "\n</main>\n</div>\n" + footer()
            if f.name == "features.html":
                pass  # light mode removed: features.html is dark again
        else:
            html = head(meta["title"], meta["desc"], meta["search"]) + header(f.name) + '<main id="main">\n' + body + "\n</main>\n" + footer()
        (OUT / f.name).write_text(html)
        print("built", f.name, len(html))

if __name__ == "__main__":
    build()
