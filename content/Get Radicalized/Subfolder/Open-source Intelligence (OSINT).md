---
tags:
  - area/tech
  - context/security
---
[[Information Security (InfoSec)]] | [[Situational Awareness]]

**The secret is already public, in five pieces, on five websites, posted by people who don't know each other. Your job is to put them on the same table.**

OSINT uses only open sources. No passwords, no tricks to get past a login, no pretending to be someone. That limit is what makes the result usable by a newspaper, a court or a boss.

## The loop

1. **Question.** One sentence with a yes, a name, a place or a date in the answer.
2. **Collect.** Wide, fast, everything saved with its link and the hour.
3. **Verify.** Two sources that don't copy each other.
4. **Analyze.** At least two explanations. Hunt for the fact that kills each one.
5. **Report.** What you know, how sure you are, what would change your mind.

Rate each item with the old military code. Source from **A** (reliable) to **F** (can't be judged). Information from **1** (confirmed) to **6** (can't be judged). A good friend with a wild rumour is A5. Write both.

## A launcher and a jogging app

* **MH17.** After the airliner was shot down over Ukraine in July 2014, volunteers at Bellingcat collected photos and videos of a Buk launcher on the road. They matched the places with shop signs, trees and shadows. They matched the vehicle with its dents, its marks and the wear on its side skirt, photo by photo. It was Buk 332, of the Russian 53rd brigade from Kursk. The official investigators reached the same brigade.
* **Strava.** In January 2018 a student, Nathan Ruser, looked at the running app's public heatmap. In empty desert there were bright little loops: soldiers jogging around the inside of their bases.

The first is what you can find. The second is what you leave.

## The toolbox

| You have | Use |
| --- | --- |
| A photo | Reverse search in Google Lens, Yandex and TinEye. Crop to one detail and search again |
| A shadow | [SunCalc](https://www.suncalc.org): direction and length give the hour |
| A place to find | [Overpass Turbo](https://overpass-turbo.eu): "a church within 100 m of a petrol station and a railway" |
| A deleted page | [Wayback Machine](https://web.archive.org) |
| A domain | RDAP or whois, [crt.sh](https://crt.sh) for its subdomains |
| A company | The public registry, court records, tenders. In Brazil, the CNPJ record lists the partners |
| A field or a port | [Copernicus Browser](https://browser.dataspace.copernicus.eu), a free satellite photo every few days |

```bash
exiftool photo.jpg                       # camera, date, sometimes GPS
whois example.com
curl -s "https://crt.sh/?q=example.com&output=json" | jq -r '.[].name_value' | sort -u
```

```
site:gov.br filetype:pdf "company name"
"exact phrase" -site:theirsite.com before:2020-01-01
```

## Aim it at yourself first

1. Search your name, phone, email and usernames, each in quotes.
2. Check your email on [Have I Been Pwned](https://haveibeenpwned.com).
3. Run `exiftool` on a photo you sent someone.
4. Look at your last thirty posts as a burglar would. When is the house empty?
5. Delete, lock, or stop repeating the username.

Do the same for your company once a quarter.

## The rules of the trade

* Archive before you read. Pages vanish the hour people get nervous.
* Never touch the target. A profile view or a test login is contact.
* Research on private people needs a lawful reason, and in Brazil the LGPD covers public data too. Collect what answers the question and drop the rest.
* Naming the wrong person ruins a life. In 2013 Reddit named an innocent student after the Boston bombing. If you aren't sure, give it to someone whose job it is.

## What kills it

Falling in love with the first theory. Ten reposts of one tweet are one source.

---
Related: [[Introduction to Cybersecurity]], [[Data crunching]], [[Automation & Artificial Intelligence (AI)]], [[How to observe]], [[Accurate Thinking]], [[Military Science]]
