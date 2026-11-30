# Engineered by Omonire (github.com/omonire)
# Build all FSCSS files for the showcase.

from pathlib import Path
import fscss

HERE = Path(__file__).resolve().parent
PUBLIC = HERE / "public"

pairs = [
    (PUBLIC / "src" / "home.fscss", PUBLIC / "style.css"),
    (PUBLIC / "src" / "templates.fscss", PUBLIC / "templates.css"),
    (PUBLIC / "template" / "salient" / "src" / "style.fscss", PUBLIC / "template" / "salient" / "style.css"),
    (PUBLIC / "template" / "spotlight" / "src" / "style.fscss", PUBLIC / "template" / "spotlight" / "style.css"),
    (PUBLIC / "template" / "ecommerce-landing-page" / "src" / "style.fscss", PUBLIC / "template" / "ecommerce-landing-page" / "style.css"),
    (PUBLIC / "template" / "school-landing-page" / "src" / "style.fscss", PUBLIC / "template" / "school-landing-page" / "style.css"),
    (PUBLIC / "template" / "google-signin" / "src" / "style.fscss", PUBLIC / "template" / "google-signin" / "style.css"),
    (PUBLIC / "template" / "pulse-saas" / "src" / "style.fscss", PUBLIC / "template" / "pulse-saas" / "style.css"),
]

new_templates = [
    "startup-landing","agency-landing","portfolio-minimal","blog-home","restaurant","real-estate","travel","fitness","saas-dashboard","product-launch","app-download","event","nonprofit","photography","podcast","newsletter","pricing-page","contact-page","faq-page","docs-home","career-page","login-page","signup-page","404-page","coming-soon","testimonial-page","feature-page","team-page","checkout-page","dashboard-analytics"
]
for t in new_templates:
    pairs.append((PUBLIC / "template" / t / "src" / "style.fscss", PUBLIC / "template" / t / "style.css"))

for src, out in pairs:
    out.parent.mkdir(parents=True, exist_ok=True)
    print(fscss.compile_file(src, out))
