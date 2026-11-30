import { operator } from "./operator";
import type { LegalChrome, LegalDoc, LegalDocId } from "./types";

const o = operator;
const address = [o.name, ...o.address].join(", ");
const months = o.waitlistRetentionMonths;

export const chrome: LegalChrome = {
  label: "Mențiuni legale",
  updated: "Ultima actualizare",
  draft: "Ciornă: lipsesc încă datele operatorului. Nu publicați pagina așa.",
  back: "Înapoi la început",
  nav: { privacy: "Informare privind confidențialitatea", terms: "Condiții de utilizare", cookies: "Politica de cookie-uri", impressum: "Date de identificare" },
};

export const docs: Record<LegalDocId, LegalDoc> = {
  privacy: {
    title: "Informare privind confidențialitatea",
    description: "Cum tratează Nonnina datele personale pe nonnina.eu și la înscrierea pentru probă.",
    intro:
      "Această informare explică ce date personale prelucrăm când vizitați nonnina.eu sau vă înscrieți pentru probă, de ce o facem și ce drepturi aveți. Se aplică doar acestui site. Serviciul Nonnina propriu-zis (apelul, asistentul vocal, mesajele către familie) va avea o informare separată înainte de orice utilizare.",
    sections: [
      {
        heading: "1. Operatorul",
        body: [
          `Operatorul, în sensul Regulamentului general privind protecția datelor (GDPR), este ${address}. Email: ${o.email}.`,
          ...(o.dpoEmail ? [`Puteți contacta responsabilul cu protecția datelor la ${o.dpoEmail}.`] : []),
        ],
      },
      {
        heading: "2. Vizita pe site",
        body: [
          "Când deschideți o pagină, browserul trimite date tehnice pe care furnizorul de găzduire le înregistrează în jurnalele serverului: adresă IP, dată și oră, pagina cerută, pagina de proveniență, browser și sistem de operare.",
          "Ne trebuie ca să afișăm site-ul și să-l ținem în siguranță. Temei: interesul nostru legitim pentru un site funcțional și sigur (art. 6 alin. 1 lit. f GDPR). Furnizorul păstrează aceste jurnale pentru o perioadă scurtă, apoi le șterge.",
          "Nu folosim instrumente de analiză, publicitate sau urmărire și nu creăm profiluri ale vizitatorilor.",
          "Fonturile sunt salvate pe serverul nostru. Browserul nu se conectează la Google și nici la alți furnizori de fonturi.",
        ],
      },
      {
        heading: "3. Înscrierea pentru probă",
        body: [
          "Dacă vă înscrieți, păstrăm:",
          { list: ["adresa de email (obligatorie)", "dacă sunteți fiu sau fiică, nepot, o structură sau altceva (obligatoriu)", "orașul în care locuiește părintele (opțional)", "mesajul (opțional)"] },
          "Folosim aceste date doar ca să vă informăm despre proba Nonnina și, dacă ne-ați scris, ca să vă răspundem. Temei: consimțământul dumneavoastră (art. 6 alin. 1 lit. a GDPR). Îl puteți retrage oricând prin email; retragerea nu afectează ce s-a făcut înainte.",
          `Păstrăm înscrierea până retrageți consimțământul, până nu ne mai trebuie și, în orice caz, nu mai mult de ${months} luni de la înscriere. Apoi o ștergem.`,
          "Ca să evităm abuzurile, formularul numără încercările de înscriere pe adresă IP. Adresa IP rămâne doar în memorie un minut și nu este salvată. Temei: interesul nostru legitim de a proteja formularul (art. 6 alin. 1 lit. f GDPR).",
        ],
      },
      {
        heading: "4. Cookie-uri",
        body: [
          "Folosim două cookie-uri mici: unul ține minte limba aleasă, celălalt răspunsul la anunțul despre cookie-uri. Nu folosim cookie-uri de analiză sau de publicitate. Detaliile sunt în [politica de cookie-uri](/cookies).",
        ],
      },
      {
        heading: "5. Cine primește datele",
        body: [
          "Folosim doi furnizori care prelucrează datele pentru noi, pe baza unor acorduri de prelucrare (art. 28 GDPR):",
          {
            table: {
              head: ["Furnizor", "Pentru ce", "Unde"],
              rows: [
                ["Vercel Inc.", "Găzduirea site-ului, jurnale de server", "Rețea globală; societate cu sediul în SUA"],
                ["Supabase Inc.", "Baza de date pentru înscrieri", "Servere în UE (Frankfurt); societate cu sediul în SUA"],
              ],
            },
          },
          "Ambele societăți au sediul în SUA, deci un acces din SUA nu poate fi exclus. Transferurile se bazează pe decizia de adecvare a Comisiei Europene pentru EU-U.S. Data Privacy Framework, dacă furnizorul este certificat, și altfel pe clauzele contractuale standard ale UE (art. 46 alin. 2 lit. c GDPR).",
          "Nu vindem datele și nu le împărtășim cu alții, în afara obligațiilor legale.",
        ],
      },
      {
        heading: "6. Drepturile dumneavoastră",
        body: [
          "Aveți dreptul:",
          {
            list: [
              "să accesați datele pe care le păstrăm despre dumneavoastră (art. 15 GDPR)",
              "să le rectificați (art. 16) sau să le ștergeți (art. 17)",
              "să limitați prelucrarea (art. 18)",
              "să le primiți într-un format portabil (art. 20)",
              "să vă opuneți prelucrării bazate pe interesul nostru legitim (art. 21)",
              "să retrageți consimțământul oricând, cu efect pentru viitor (art. 7 alin. 3)",
            ],
          },
          `Scrieți la ${o.email}. Puteți depune și o plângere la o autoritate de supraveghere, în special în țara în care locuiți sau lucrați (în România, ANSPDCP). Autoritatea competentă pentru noi este: ${o.supervisoryAuthority}.`,
        ],
      },
      {
        heading: "7. Alte informații",
        body: [
          "Nu sunteți obligat să ne dați date. Fără adresă de email nu vă puteți înscrie; restul site-ului funcționează normal.",
          "Nu luăm decizii despre dumneavoastră bazate exclusiv pe o prelucrare automată.",
          "Protejăm datele în tranzit cu criptare TLS și limităm accesul la persoanele care au nevoie de ele.",
          "Vom actualiza această informare când se schimbă site-ul sau legea. Data de sus arată versiunea actuală.",
        ],
      },
    ],
  },
  terms: {
    title: "Condiții de utilizare",
    description: "Regulile pentru folosirea nonnina.eu și a înscrierii la proba Nonnina.",
    intro: `Aceste condiții se aplică site-ului nonnina.eu și înscrierii pentru probă, administrate de ${address} („noi”). Folosind site-ul, le acceptați.`,
    sections: [
      {
        heading: "1. Ce este acest site",
        body: [
          "nonnina.eu prezintă Nonnina, un asistent vocal pentru persoanele în vârstă care locuiesc acasă, încă în dezvoltare. Site-ul are scop informativ. Folosirea lui și înscrierea sunt gratuite și nu creează un contract pentru serviciul Nonnina.",
          "Exemplele din pagină arată cum va suna un apel. Pot fi modificate.",
        ],
      },
      {
        heading: "2. Nu este serviciu de urgență și nu este consultanță",
        body: [
          "Nonnina nu este un serviciu de urgență și nu îl înlocuiește. În caz de urgență sunați la 112.",
          "Conținutul acestui site oferă o orientare generală. Nu este consultanță medicală, juridică, fiscală sau financiară și nu înlocuiește un medic, un avocat sau un centru de consiliere.",
        ],
      },
      {
        heading: "3. Înscrierea",
        body: [
          "Înscrierea nu dă dreptul de a folosi Nonnina, nici la un moment anume, nici la un preț anume. Indicați o adresă de email reală, a dumneavoastră. Vă puteți retrage oricând, scriindu-ne.",
          "Cum tratăm datele este explicat în [informarea privind confidențialitatea](/privacy).",
        ],
      },
      {
        heading: "4. Folosire corectă",
        body: ["Nu folosiți site-ul în mod abuziv, de exemplu cu înscrieri automate, încercări de a-i sparge securitatea sau supraîncărcându-l."],
      },
      {
        heading: "5. Conținut și marcă",
        body: [
          "Textele, imaginile, numele și logo-ul Nonnina și grafica acestui site sunt protejate. Puteți consulta site-ul și împărtăși linkurile. Orice altă folosire cere acordul nostru, în afara a ceea ce permite legea.",
          "Nu răspundem pentru conținutul site-urilor externe către care punem link. Le-am verificat când am pus linkul; dacă aflăm că un link încalcă legea, îl scoatem.",
        ],
      },
      {
        heading: "6. Răspundere",
        body: [
          "Răspundem fără limită pentru dol și culpă gravă, pentru vătămarea vieții, a corpului sau a sănătății și în cazurile prevăzute de norme imperative, cum este legea germană privind răspunderea pentru produse.",
          "Pentru culpă ușoară răspundem doar dacă este încălcată o obligație esențială pentru folosirea site-ului, și doar pentru prejudiciul tipic și previzibil. În rest, răspunderea pentru culpă ușoară este exclusă.",
          "Încercăm să ținem site-ul disponibil și corect, dar nu putem garanta acest lucru.",
        ],
      },
      {
        heading: "7. Modificări",
        body: ["Putem actualiza aceste condiții, de exemplu când se schimbă site-ul. Se aplică versiunea publicată aici în momentul în care folosiți site-ul."],
      },
      {
        heading: "8. Legea aplicabilă și litigiile",
        body: [
          "Se aplică legea germană. Dacă sunteți consumator, rămân valabile protecțiile imperative din legea țării în care locuiți.",
          "Nu suntem obligați și nici dispuși să participăm la proceduri de soluționare a litigiilor în fața unui organism de conciliere pentru consumatori.",
          "Dacă o clauză nu este valabilă, celelalte rămân în vigoare.",
        ],
      },
    ],
  },
  cookies: {
    title: "Politica de cookie-uri",
    description: "Cele două cookie-uri folosite de nonnina.eu, și de ce.",
    intro: "Cookie-urile sunt fișiere text mici pe care un site le salvează în browser. Pagina aceasta le enumeră pe cele de pe nonnina.eu. Este scurtă, pentru că sunt doar două și niciunul nu vă urmărește.",
    sections: [
      {
        heading: "1. Cookie-urile pe care le folosim",
        body: [
          {
            table: {
              head: ["Nume", "Scop", "Tip", "Durată"],
              rows: [
                ["nonnina-locale", "Ține minte limba aleasă (italiană, engleză sau română)", "Funcțional, prima parte", "1 an"],
                ["nonnina-consent", "Ține minte răspunsul la anunțul despre cookie-uri, ca să nu mai fie arătat", "Necesar, prima parte", "1 an"],
              ],
            },
          },
          "nonnina-locale este setat doar când alegeți o limbă cu selectorul IT · EN · RO și conține numai codul limbii. nonnina-consent este setat când răspundeți la anunț și conține doar \"all\" sau \"necessary\".",
        ],
      },
      {
        heading: "2. Ce nu folosim",
        body: [
          "Niciun cookie de analiză, publicitate, rețele sociale sau de la terți și nicio urmărire similară, cum ar fi pixeli sau amprentare. Fonturile sunt salvate pe serverul nostru, deci niciun furnizor de fonturi nu vede vizita.",
        ],
      },
      {
        heading: "3. Temeiul",
        body: [
          "Ambele cookie-uri sunt necesare pentru o funcție pe care ați cerut-o, deci nu este nevoie de consimțământ (art. 5 alin. 3 din directiva ePrivacy; în Italia, art. 122 din Codul privind confidențialitatea).",
          "Arătăm totuși un anunț scurt, ca să știți ce salvăm. Astăzi „Accept” și „Doar necesare” au același efect, pentru că nu există nimic opțional de activat. Dacă într-o zi adăugăm cookie-uri sau instrumente opționale, vor funcționa doar după „Accept” și vom actualiza întâi această pagină.",
        ],
      },
      {
        heading: "4. Alegerile dumneavoastră",
        body: [
          "Puteți schimba alegerea oricând din „Setări cookie”, jos în pagină. Puteți și șterge sau bloca cookie-urile din browser; site-ul funcționează în continuare, alege limba după setările browserului și arată din nou anunțul.",
          "Mai multe despre prelucrarea datelor personale sunt în [informarea privind confidențialitatea](/privacy).",
        ],
      },
    ],
  },
  impressum: {
    title: "Date de identificare",
    description: "Cine administrează nonnina.eu.",
    intro: "Datele de identificare ale furnizorului nonnina.eu.",
    sections: [
      { heading: "Furnizor", body: [{ list: [o.name, ...o.address] }] },
      ...(o.representative ? [{ heading: "Reprezentat de", body: [o.representative] }] : []),
      { heading: "Contact", body: [`Email: ${o.email}`] },
      ...(o.vatId ? [{ heading: "Cod TVA", body: [o.vatId] }] : []),
      { heading: "Responsabil pentru conținut", body: [`${o.contentResponsible}, ${o.address.join(", ")}`] },
    ],
  },
};
