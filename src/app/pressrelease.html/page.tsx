import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../globals.scss"
import "./pressrelease.scss"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "#femalepressure",
}

export default () => {
  return (
    <>
      <ScrollToTopOnMount />
      <section className="sectionPressrelease">
        <div className="centerPressrelease">
          <Link className="clickLink" href="#czech">
            ČEŠTINA
          </Link>{" "}
          /{" "}
          <Link className="clickLink" href="#german">
            DEUTSCH
          </Link>{" "}
          /{" "}
          <Link className="clickLink" href="#greek">
            ΕΛΛΗΝΙΚA;
          </Link>{" "}
          /{" "}
          <Link className="clickLink" href="#english">
            ENGLISH
          </Link>{" "}
          /{" "}
          <Link className="clickLink" href="#spanish">
            ESPAÑOL
          </Link>{" "}
          /
          <Link className="clickLink" href="#french">
            FRANÇAIS
          </Link>{" "}
          {/* /{" "}
          <Link className="clickLink" href="#hebrew">
            עִבְרִית
          </Link>{" "} */}
          /{" "}
          <Link className="clickLink" href="#italian">
            ITALIANO
          </Link>{" "}
          /{" "}
          <Link className="clickLink" href="#japanese">
            日本語
          </Link>{" "}
          /{" "}
          <Link className="clickLink" href="#polish">
            POLSKI
          </Link>{" "}
          /{" "}
          <Link className="clickLink" href="#portugese">
            PORTUGÊS
          </Link>
        </div>
        <br />
        <div id="czech">
          <div className="centerPressrelease">
            <p>ČEŠTINA </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                Tiskové prohlášení – 8. března 2013 – Mezinárodní den žen
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                Naléhavá výzva reprezentace žen v elektronické hudbě a na poli
                digitálního umění
              </span>
            </p>
            <p>
              V návaznosti na nedávnou veřejnou debatu o sexismu v německých
              médiích female:pressure volá po kolektivní revizi zastoupení žen v
              elektronické hudbě a v digitálním umění. Chtěli bychom proto
              přispět s analýzou našeho aktuálního pracovního klimatu.{" "}
            </p>
          </div>
          <p>
            female:pressure je mezinárodní databáze podporující zájmovou skupinu
            žen v oblasti elektronické hudby a digitálního umění: hudebnice,
            DJky, hudební producentky a umělkyně, zpěvačky, výtvarné umělkyně,
            booking agentky, majitelky nahrávacích společností, výzkumné
            pracovnice a akademické pracovnice v těchto oblastech.
            female:pressure sdružuje více než 1100 žen z 56 zemí, z nichž mnohé
            jsou mezinárodně aktivní profesionální umělkyně ve specializovaných
            oborech.
          </p>
          <p>
            Členky sítě female:pressure pracují ve zdánlivě progresivní scéně
            elektronické hudby a její subkultury. Nicméně, zjišťujeme,{" "}
            <span className="italicPressrelease">
              že ženy jsou notoricky nedostatečně zastoupeny ve světě současné
              hudební produkce a performance
            </span>
            . Skupina female:pressure by Vás proto ráda vyzvala, abyste jste si
            prohl´dli shromážděné údaje, aby se mechanismy tohoto specifického
            trhu staly transparentnější.
          </p>
          <p>
            Podívali jsme se do statistik zaznamenávající nominace hudebníků na
            festivalech, vydávání desek u nahrávacích společností a výskyt žen v
            několika top 100 seznamech. Výsledky jsou šokující a deprimující a
            to i pro ty z nás, které jsou intenzivně zapojeny do dění na scéně.{" "}
            <span className="italicPressrelease">
              Většina festivalů ‐ ať již jsou financovány z veřejných prostředků
              nebo ne ‐ jasně nepřikládá žádný význam zajištění odpovídajícího
              poměru v zastoupení umělkyň, nebo rozmanitosti obecně.
            </span>{" "}
            To platí taktéž pro hudební vydavatelství ‐ v Německu (epicentru
            elektronické hudby a žen umělkyň), stejně jako v mnoha jiných
            zemích.{" "}
            <span className="italicPressrelease">
              V současné době, může být 10% podíl zastoupení žen považován za
              nadprůměr.
            </span>
            Cítíme, že je nepřijatelné, aby ve 21. století bylo praxí to, že na
            velkém festivalu bude vystupovat jen jedna jediná žena. Naše
            kolegyně jsou pro nás inspirací a cítíme, že diváci by je také rádi
            uslyšeli hrát a uviděli vystupovat. Výsledky našeho průzkumu
            naleznete zde:{" "}
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            Jako kolektivní seskupení věříme, že je důležité{" "}
            <span className="italicPressrelease">
              zvýšit povědomí o této problematice a budeme usilovat o změnu
              line-upů na festivalech i na rozpisech hudebních labelů
            </span>
            ‐ z hlediska pohlaví, věku, kulturního zázemí, etnicity ale i (ne)
            schopnosti. Nepředpokládáme, že by se záměry organizátorů a kurátorů
            rezervovat téměř výhradně mužské umělce zakládali na prosté
            nenávisti. Spíše se domníváme, že tak činí proto, že dodržují
            nepsané společenské konvence, že chtějí podpořit jejich zájmovou
            skupinu a neuvažují o sociálně-politických dimenzích jejich výběru.
            Oproti tomu{" "}
            <span className="italicPressrelease">
              festivaly financované například nadacemi umění, které pobírají
              finanční dotace od státu
            </span>
            , by měly být zodpovědnější a více se zabývat myšlenkou rovných
            příležitostí pro ženy.
          </p>
          <p>
            <span className="italicPressrelease">
              Požadujeme informovanost, zaujetí jasného postoje
            </span>
            , že nedostatek rozmanitosti je neinspirativní a pohodlný,
            společensky zpátečnický a v žádném případě se nemůže považovat za
            vizionářský ‐ ne-li za prezentující přehled těch nejzajímavějších
            umělců a umění současnosti, natož budoucnosti. Nen&amp;iacut; zde
            žádná omluva pro neustálé přehlížení schopných a zajímavých umělkyň.{" "}
            <span className="italicPressrelease">
              Při výběru účinkujících na festivaly (zejména pro ty, které mají
              podporu z veřejných finančních prostředků) musí být cílem více
              reprezentativní poměr žen a mužů
            </span>
            , což bude i lépe odrážet situaci v populaci, které doufají sloužit.
          </p>
          <p>
            Naše práce je pro nás důležitá, je projevem vitální kultury, výrazem
            naší doby a tohle je náš příspěvek k tomuto kulturního dialogu.
            Samozřejmě, že také klademe silný důraz na kvalitu, na zvládnutí
            našich nástrojů produkce hudby a instrumentů, propracovanosti
            hudebních výrazových prostředků a stylu. Ale{" "}
            <span className="italicPressrelease">
              klíčový bod kulturního pokroku a zlepšení spočívá v interakci s
              odborným publikem
            </span>
            : výkon, výměna, zpětná vazba, hodnocení, uvolnění, reprezentace,
            ale i pokusy a omyly jsou základní kroky v rozvoji řemesla a
            tvořivosti.
          </p>
          <p>
            Buďme upřímní ‐ už toho stačilo.{" "}
            <span className="italicPressrelease">
              female:pressure věří, že není žádný důvod pro dominanci mužů v
              hudebních aktivitách. Potřebujeme ‐ a platící diváci si to
              zaslouží ‐ osvěžující a zábavnou rozmanitost!
            </span>
          </p>
          <p>
            Kurátoři festivalů, sponzoři, majitelé hudebních nakladatelstvé,
            novináři:{" "}
            <span className="italicPressrelease">
              Dejte ženám více příležitostí!
            </span>
            <br />
            Kurátorky ženských festival, sponzorkyně, majitelky hudebních
            nakladatelstvé, novinářky: Nesnažte se být lepšími pouze
            “riskováním” zavedených mužských umělců!{" "}
            <span className="italicPressrelease">Dejte ženám více šancí!</span>
          </p>
          <p>
            Těšíme se na Vaši odpověď a do budoucnosti na pozitivní vývoj v
            tomto sektoru kultury. Prosím, neváhejte{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              nás kontaktovat
            </Link>
            , pokud máte dotazy týkající se tohoto problému.
          </p>
          <p>Pro světlejší budoucnost umění.</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_CZ.pdf"
              >
                Stáhnout naše prohlášení jako PDF
              </Link>
            </p>
            <br />
          </div>
        </div>
        <div id="german">
          <div className="centerPressrelease">
            <p>DEUTSCH </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                Pressemitteilung – 8. März 2013 – Internationaler Frauentag
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                Ein dringender Appell: Mehr Raum für Frauen in elektronischer
                Musik und digitaler Kunst!
              </span>
            </p>
            <p>
              Nach der kürzlich entbrannten Sexismusdebatte ruft female:pressure
              zur gründlichen Revision weiblicher Beteiligung in elektronischer
              Musik und digitaler Kunst auf. Dazu wollen wir mit einer Analyse
              unserer Arbeitsbedingungen beitragen.
            </p>
          </div>
          <p>
            female:pressure ist eine internationale Datenbank und ein Netzwerk
            von Frauen, die im Bereich elektronischer Musik und Computerkunst
            arbeiten: DJs, Musikerinnen und Produzentinnen, Vokalistinnen,
            bildende Künstlerinnen, Bookerinnen, Labelmacherinnen,
            Wissenschaftlerinnen und Akademikerinnen, die sich mit der Materie
            beschäftigen. Wir haben über 1100 Mitglieder in 56 Ländern, viele
            von ihnen sind professionell und international tätig.
          </p>
          <p>
            Die female:pressure Künstlerinnen gehören zu der als fortschrittlich
            eingestuften Szene der elektronischen Musik und ihren Subkulturen.
            Trotzdem sind{" "}
            <span className="italicPressrelease">
              Frauen im Bereich zeitgenössischer Musikproduktion und deren
              Aufführung notorisch unterrepräsentiert
            </span>
            . Die female:pressure Gruppe möchte deshalb dazu auffordern, einen
            nüchternen Blick auf die Tatsachen zu werfen, und will die
            Mechanismen dieses spezifischen Marktes beleuchten.
          </p>
          <p>
            Wir haben Line-Ups von Festivals untersucht, Veröffentlichungen von
            Plattenlabels, Frauenquoten in diversen Top 100 Listen. Die
            Ergebnisse sind erschütternd – selbst für uns, die wir mitten in der
            Szene zuhause sind.{" "}
            <span className="italicPressrelease">
              Die meisten Festivals, ob mit öffentlichen Geldern gefördert oder
              nicht, legen offensichtlich so gut wie keinen Wert auf einen
              adäquaten Frauenanteil und Diversität.
            </span>
            Ähnliches gilt für Labelveröffentlichungen – in Deutschland, einem
            Epizentrum elektronischer Musik und ihren Künstlerinnen, genauso wie
            in vielen anderen Ländern.{" "}
            <span className="italicPressrelease">
              Ein Frauenanteil von 10 % kann heutzutage bereits als
              überdurchschnittlich gelten.
            </span>{" "}
            Es ist inakzeptabel, dass wir uns im 21. Jahrhundert immer noch oft
            als einzige Künstlerin auf einem Festival wiederfinden. Kolleginnen
            bei der Arbeit zuzusehen, inspiriert uns und wir glauben, dass ihnen
            auch das Publikum gerne zuhören würde. Die detaillierte Auswertung
            unserer Recherchen ist hier zu finden:{" "}
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            Wir wollen der{" "}
            <span className="italicPressrelease">
              Öffentlichkeit diese Problematik bewusst machen und fordern eine
              größere Vielfalt im Line-Up von Festivals und bei Plattenlabels
            </span>{" "}
            – Vielfalt im Hinblick auf Geschlecht, Alter, kulturelle Identität
            und (Nicht)Behinderung. Wir unterstellen nicht, dass Veranstalter
            und Kuratoren aus purer Misogynie fast ausschließlich männliche,
            weiße Künstler buchen, sondern weil es den sozialen Gepflogenheiten
            entspricht, die Peer-Group gepflegt werden will und sie über die
            gesellschaftspolitischen Aspekte ihrer Auswahl nicht nachdenken. Die{" "}
            <span className="italicPressrelease">
              Frage nach Verantwortung und Chancengleichheit stellt sich noch
              dringlicher, wenn Mittel der öffentlichen Hand ins Spiel kommen
            </span>
            , also indirekt von einem breiten Querschnitt der Bevölkerung
            stammen.
          </p>
          <p>
            <span className="italicPressrelease">
              Wir fordern ein neues Bewusstsein.
            </span>{" "}
            Eine Haltung, die klar macht, dass mangelnde Diversität einfallslos
            und faul, gesellschaftlich rückwärtsgewandt ist und keinesfalls als
            visionär gelten kann, da weder die große Bandbreite spannender und
            kompetenter Künstler_innen der Gegenwart noch der Zunkunft
            präsentiert wird. Es gibt keine Rechtfertigung für die
            vorherrschende Homogenität!
            <span className="italicPressrelease">
              Festivalkurator_innen – besonders jene, die in den Genuss
              öffentlicher Gelder kommen – müssen in ihren Line-Ups ein
              repräsentativeres Geschlechterverhältnis erzielen
            </span>{" "}
            und so auch die Bevölkerung besser widerspiegeln, die sie
            ansprechen.
          </p>
          <p>
            Unsere Musik ist uns wichtig: sie ist Manifestation einer lebendigen
            Kultur, Ausdruck unserer Zeit und ein Beitrag zum Dialog mit der
            Gesellschaft. Selbstverständlich legen wir auch Wert auf die
            Qualität unserer Arbeit, auf Beherrschung der Produktionsmittel und
            Instrumente, auf Raffinesse von Stil und musikalischem Ausdruck.
            Aber{" "}
            <span className="italicPressrelease">
              der ausschlaggebende Punkt kultureller Entwicklung und
              Verfeinerung liegt in der Interaktion mit dem fachkundigen
              Publikum
            </span>
            : Spielen, Feedback, Veröffentlichen, Austausch und Ausprobieren
            sind essentielle Schritte auf dem Weg zur kreativen Entfaltung, zur
            Perfektion!
          </p>
          <p>
            <span className="italicPressrelease">
              Wir brauchen nicht noch mehr männerdominierte Musikveranstaltungen
            </span>
            , bei denen oft genug mediokre Darbietungen durch gegenseitiges
            Schulterklopfen honoriert werden.{" "}
            <span className="italicPressrelease">
              Wir brauchen eine erquickliche und unterhaltsame Vielfalt – das
              zahlende Publikum verdient sie genauso!
            </span>
          </p>
          <p>
            Festivalkuratoren, Förderer, Labelmacher, Journalisten:{" "}
            <span className="italicPressrelease">
              Gebt den Frauen mehr Raum!
            </span>
            <br />
            Kuratorinnen, Förderinnen, Labelmacherinnen, Journalistinnen:
            Versucht nicht, die besseren Männer zu sein, indem ihr strikt auf
            die etablierten, männlichen Künstler setzt!{" "}
            <span className="italicPressrelease">
              Gebt den Frauen mehr Chancen!
            </span>
          </p>
          <p>
            Wir freuen uns auf Antworten und hoffen, dass sich dieser
            Kulturbereich positiv entwickeln wird. Zögern Sie nicht, uns zu{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              kontaktieren
            </Link>
            , falls Sie Rückfragen zum Thema haben.
          </p>
          <p>Auf eine glänzende Zukunft der Künste!</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_DE.pdf"
              >
                Download unseres Statements als PDF
              </Link>
            </p>
            <br />
          </div>
        </div>
        <div id="greek">
          <div className="centerPressrelease">
            <p>ΕΛΛΗΝΙΚA </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                Δήλωση Τύπου – 8 Μαρτίου 2013 – Παγκόσμια Ημέρα της Γυναίκας
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                Ένα επείγον κάλεσμα για εκπροσώπηση των γυναικών στην
                ηλεκτρονική μουσική και τις ψηφιακές τέχνες.
              </span>
            </p>
            <p>
              Σε συνέχεια του πρόσφατου δημόσιου διαλόγου στο θέμα του σεξισμού,
              στα γερμανικά μέσα μαζικής ενημέρωσης, το δίκτυο female:pressure
              κάνει έκκληση για μια συλλογική αναθεώρηση της γυναικείας
              εκπροσώπησης στην ηλεκτρονική μουσική και τις ψηφιακές τέχνες. Θα
              θέλαμε λοιπόν, να συνδράμουμε με μια ανάλυση του τρέχοντος
              εργασιακού μας κλίματος.
            </p>
          </div>
          <p>
            Το female:pressure είναι μια διεθνής βάση δεδομένων και ένα δίκτυο
            υποστήριξης γυναικών που κινούνται στον χώρο της ηλεκτρονικής
            μουσικής και των ψηφιακών τεχνών: μουσικοί, DJs, παραγωγοί και
            ερμηνευτές· τραγουδίστριες· εικαστικοί· booking agents· ιδιοκτήτριες
            -δισκογραφικών- εταιρειών (label owners)· ερευνήτριες και
            ακαδημαϊκοί στους εν λόγω τομείς. Τα μέλη μας ξεπερνούν τα 1.100,
            από 56 χώρες συνολικά, ενώ πολλά από αυτά πρόκειται για
            επαγγελματίες καλλιτέχνιδες με ενεργό δράση σε διάφορους τομείς στον
            οποίο η κάθεμία εξειδικεύεται.
          </p>
          <p>
            Τα μέλη του δικτύου female:pressure κινούνται κυρίως εντός μιας
            φαινομικά προοδευτικής ηλεκτρονικής σκηνής και των υποκουλτούρων
            της. Ωστόσο, θεωρούμε πως
            <span className="italicPressrelease">
              τα ποσοστά της γυναικείας εκπροσώπησης στους χώρους της σύγχρονης
              μουσικής παραγωγής και ερμηνείας είναι εμφανώς χαμηλά.
            </span>{" "}
            Η ομάδα του female:pressure λοιπόν, θα ήθελε να σάς προσκαλέσει να
            ρίξετε μια ματιά στα -στατιστικά- στοιχεία, και να βοηθήσετε ώστε οι
            μηχανισμοί της συγκεκριμένης αγοράς να γίνουν πιο διαφανείς.
          </p>
          <p>
            Έχουμε μελετήσει τα στατιστικά στοιχεία όσον αφορά σε συμμετέχοντες
            καλλιτέχνες φεστιβάλ (festival line-ups), κυκλοφορίες δισκογραφικών
            εταιρειών και εμφάνιση γυναικών σε διάφορες λίστες τύπου{" "}
            <i>Top 100</i>. Τα αποτελέσματα είναι σοκαριστικά και αποκαρδιωτικά,
            ακόμη και για όσες από εμάς είμαστε βαθιά αναμεμειγμένες στην εν
            λόγω σκηνή.{" "}
            <span className="italicPressrelease">
              Τα περισσότερα φεστιβάλ – χρηματοδοτούμενα ή μη – είναι ξεκάθαρο
              πως δεν δίνουν καμμία βάση στην εξασφάλιση μιας σωστής (και
              δίκαιης) αναλογίας γυναικών καλλιτέχνιδων, ή ποικιλομορφίας
              γενικότερα.
            </span>{" "}
            Το ίδιο ισχύει προφανώς και για τις δισκογραφικές κυκλοφορίες – τόσο
            στην Γερμανία (ένα από τα επίκεντρα της ηλεκτρονικής μουσικής και
            καλλιτέχνιδων), όσο και σε πολλές άλλες χώρες.{" "}
            <span className="italicPressrelease">
              Σήμερα, μια αναλογία του 10% γυναικών καλλιτέχνιδων μπορεί να
              ληφθεί υπ'όψιν ως ποσοστό πάνω από τον μέσο όρο.
            </span>{" "}
            Αισθανόμαστε πως είναι ανεπίτρεπτο στον 21ο αιώνα να καταλήγουμε να
            είμαστε οι μόνες γυναίκες που συμμετέχουν σε ένα μεγάλο φεστιβάλ.
            Θεωρούμε πως οι γυναίκες συνάδελφοι χαρίζουν έμπνευση τόσο σε εμάς,
            όσο και στο κοινό το οποίο θα πρέπει να έχει την ευκαιρία να τις δει
            και να τις ακούσει να ερμηνεύουν. Παρακαλούμε, όπως διαβάσατε τα
            αποτελέσματα της έως τώρα έρευνάς μας, εδώ:
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            Ως ένα συλλογικό σώμα, πιστεύουμε πως{" "}
            <span className="italicPressrelease">
              η ευαισθητοποίηση για αυτό το θέμα είναι κάτι το πολύ σημαντικό,
              το οποίο μπορεί να βοηθήσει στην δημιουργία μεγαλύτερης ποικιλίας
              στα line-up των φεστιβάλ και των δισκογραφικών καταλόγων
            </span>{" "}
            – σε σχέση με το φύλο, την ηλικία, τον πολιτισμό /κουλτούρα, την
            εθνικότητα και την (αν)ικανότητα / αναπηρία. Δεν θέλουμε να
            υποθέσουμε πως το κίνητρο των διοργανωτών και επιμελητών να
            προσκαλούν και να κλείνουν, σχεδόν αποκλειστικά λευκούς άνδρες
            καλλιτέχνες, έγκειται σε καθαρό μισογυνισμό. Θα προτιμούσαμε να
            συμπεράνουμε πως δρουν με τον συγκεκριμένο τρόπο επειδή είναι
            κοινωνικά συμβατός, επειδή θέλουν να προωθήσουν τον κύκλο τους και
            επειδή δεν λαμβάνουν υπ'όψιν τους τις κοινωνικο-πολιτικές διαστάσεις
            των επιλογών τους.{" "}
            <span className="italicPressrelease">
              Υπάρχουν πολλά αντίστοιχα και πολύ σημαντικά θέματα ισότητας
              ευκαιριών και ευθυνών σε περιπτώσεις όπου φεστιβάλ δέχονται μεγάλη
              οικονομική ενίσχυση από φορείς χρηματοδότησης τέχνης
            </span>
            , οι οποίοι, με την σειρά τους, λαμβάνουν οικονομικές συνεισφορές
            από μια μεγάλη μερίδα της κοινωνίας.
          </p>
          <p>
            <span className="italicPressrelease">
              Ζητάμε μια νέα ευαισθητοποίηση
            </span>
            , μια συμπεριφορά που κάνει σαφές ότι η έλλειψη ποικιλίας δεν
            προσφέρει ούτε έμπνευση, ούτε δραστηριοποίηση· μια τέτοια έλλειψη
            μπορεί να προκαλέσει την αντίδραση της κοινωνίας και σε καμμία
            περίπτωση δεν μπορεί να ισχυριστεί ότι έχει όραμα – ούτε ότι
            παρουσιάζει το πλήρες φάσμα σημαντικών καλλιτεχνών ή τέχνης του
            σήμερα ή του μέλλοντος. Πραγματικά, δεν υπάρχει δικαιολογία για την
            επικρατούσα απουσία προβολής ενός ευρέους φάσματος ικανών και
            ενδιαφέροντων καλλιτεχνών.{" "}
            <span className="italicPressrelease">
              Τα line-ups των φεστιβάλ (ειδικά εκείνων που χαίρουν δημόσιας /
              κρατικής χρηματοδότησης) πρέπει να στοχεύουν σε μια πιο
              αντιπροσωπευτική αναλογία γυναικών-ανδρών καλλιτεχνών
            </span>
            , αντανακλώντας έτσι και τον πληθυσμό που ελπίζουν να εξυπηρετούν
            πιο στενά.
          </p>
          <p>
            Το έργο μας είναι σημαντικό για εμάς, ως μια έκφραση ενός πολιτισμού
            με ζωτικότητα, μια έκφραση της εποχής μας και της συνεισφοράς μας σε
            αυτόν τον πολιτισμικό διάλογο. Βεβαίως, δίνουμε επίσης βάρος στην
            ποιότητα, στον βέλτιστο χειρισμό των εργαλείων και οργάνων παραγωγής
            μας, στον εκλεπτισμό των μουσικών μας μέσων έκφρασης και ύφους.
            Όμως,{" "}
            <span className="italicPressrelease">
              το στοιχείο καθοριστικής σημασίας για μια πολιτισμική εξέλιξη και
              βελτίωση βρίσκεται στην αλληλεπίδραση με ένα εμπειρογνώμον κοινό
            </span>
            : ερμηνεία (συναυλίες), ανταλλαγή, γνώμη (feedback), αξιολόγηση,
            κυκλοφορία, εκπροσώπηση, δοκιμή και λάθος, είναι όλα ουσιαστικά
            βήματα στην εξελικτική πορεία της τέχνης και της δημιουργικότητας
            του καθενός.
          </p>
          <p>
            Ας είμαστε ειλικρινείς – αρκετά..., φτάνει πια.{" "}
            <span className="italicPressrelease">
              Το δίκτυο female:pressure πιστεύει πως δεν υπάρχει δικαιολογία για
              περισσότερα ανδροκρατούμενα event. Χρειαζόμαστε – όπως και το
              κοινό που πληρώνει, δικαιούται – μια αναζωογονητική και ψυχαγωγική
              ποικιλομορφία!
            </span>
          </p>
          <p>
            Προς:
            <br />- Καλλιτεχνικούς Επιμελητές των Φεστιβάλ, Χορηγούς, Ιδιοκτήτες
            Δισκογραφικών, Δημοσιογράφους:{" "}
            <span className="italicPressrelease">
              Δώστε περισσότερες ευκαιρίες στις γυναίκες!
            </span>
            <br />- (Γυναίκες) Καλλιτεχνικές Επιμελήτριες των Φεστιβάλ,
            Χορηγούς, Ιδιοκτήτριες Δισκογραφικών, Δημοσιογράφους / Συντάκτριες:
            Μην προσπαθείτε να φαίνεστε ως καλύτεροι άνδρες παίρνοντας το ρίσκο
            μόνο με καταξιωμένους, (άνδρες) καλλιτέχνες!{" "}
            <span className="italicPressrelease">
              Δώστε μια ευκαιρία σε περισσότερες γυναίκες!
            </span>
          </p>
          <p>
            Προσβλέπουμε στην ανταπόκρισή σας, καθώς και σε θετικές εξελίξεις σε
            αυτόν τον πολιτισμικό τομέα, στο μέλλον. Παρακαλούμε, μην διστάσετε
            να{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              επικοινωνήσετε
            </Link>{" "}
            μαζί μας για τυχόν απορίες σας σχετικά με το εν λόγω θέμα.
          </p>
          <p>Για ένα καλύτερο μέλλον για τις τέχνες.</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_GR.pdf"
              >
                κατεβάστε την δήλωσή μας σε μορφή PDF
              </Link>
            </p>
            <br />
          </div>
        </div>
        <div id="english">
          <div className="centerPressrelease">
            <p>ENGLISH </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                Press statement – 8 March 2013 – International Women's Day
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                An urgent call for female representation in electronic music and
                digital arts
              </span>
            </p>
            <p>
              Following on from recent public debate on sexism in the German
              media female:pressure is calling for a collective revision of
              female representation in electronic music and digital arts. We
              would therefore like to contribute with an analysis of our current
              working climate.
            </p>
          </div>
          <p>
            female:pressure is an international database and support network of
            women in the fields of electronic music and digital art: musicians,
            DJs, producers and performers; vocalists; visual artists; booking
            agents; label owners; researchers and academics in these fields. We
            have over 1100 members in 56 countries, many of whom are
            internationally-active professional artists in their specialist
            fields.
          </p>
          <p>
            The members of the female:pressure network operate within a
            seemingly progressive electronic music scene and its subcultures.
            However, we find that
            <span className="italicPressrelease">
              women are notoriously under-represented in the realms of
              contemporary music production and performance
            </span>
            . The female:pressure group would therefore like to invite you to
            take a look at the facts and make the mechanisms of this specific
            market more transparent.
          </p>
          <p>
            We have looked into statistics regarding festival line-ups, record
            label releases and the appearance of women in several top 100 lists.
            The results are shocking and disheartening, even for us deeply
            involved in the scene.{" "}
            <span className="italicPressrelease">
              Most festivals – whether financed through public funds or not –
              clearly do not place any value on ensuring an appropriate ratio of
              female artists, or diversity in general.
            </span>{" "}
            This also evidently applies to label releases – in Germany (an
            epicentre of electronic music and female artists) as much as in many
            other countries.{" "}
            <span className="italicPressrelease">
              Nowadays, a 10% proportion of female artists can be considered
              above average.
            </span>{" "}
            We feel it is unacceptable in the 21st century that we can still end
            up being the only woman performing at a large festival. We find our
            female colleagues inspiring and feel that audiences would also like
            to hear them and see them perform. Please find the results of our
            research so far here:{" "}
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            As a collective body, we believe it is crucial to{" "}
            <span className="italicPressrelease">
              raise awareness about this issue and push for more diverse
              line-ups in festivals and on label rosters
            </span>{" "}
            – in terms gender, age, culture, ethnicity and (dis)ability. We do
            not want to assume that the motive of organizers and curators to
            book almost exclusively male, white artists lies in pure misogyny.
            We would rather conclude that they do so because it matches social
            conventions, because they want to promote their peer group and
            because they don't consider the socio-political dimensions of their
            selection. There are more concerning{" "}
            <span className="italicPressrelease">
              issues of equality of opportunity and accountability where
              festivals are largely funded by arts funding bodies
            </span>{" "}
            which, in turn, receive financial contributions from a cross-section
            of society.
          </p>
          <p>
            <span className="italicPressrelease">
              We demand a new awareness
            </span>
            , an attitude that makes clear that a lack of diversity is
            uninspired and lazy, socially reactionary and can in no case claim
            to be visionary – neither presenting the panoply of exciting artists
            and art of today nor the future. There really is no excuse for the
            prevalent lack of visibility of a diverse range of competent and
            exciting artists.{" "}
            <span className="italicPressrelease">
              Festival line-ups (especially those that enjoy public funding)
              need to be aiming for a more representative female-to-male artist
              ratio
            </span>
            , thereby reflecting the population they hope to serve more closely.
          </p>
          <p>
            Our work is important to us as a manifestation of a culture with
            vitality, an expression of our times and our contribution to this
            cultural dialogue. Of course, we also attach importance to quality,
            to the mastering of our production tools and instruments, to the
            sophistication of our musical means of expression and style. But{" "}
            <span className="italicPressrelease">
              the crucial point of cultural progress and improvement lies in the
              interaction with an expert audience
            </span>
            : performance, exchange, feedback, evaluation, releasing,
            representation, trial and error are essential steps in the
            development of one's craft and creativity.
          </p>
          <p>
            Let's be frank – enough is enough.{" "}
            <span className="italicPressrelease">
              female.pressure believes there is no justification for more
              male-dominated music events. We need – and paying audiences
              deserve – invigorating and entertaining diversity!
            </span>
          </p>
          <p>
            Festival curators, sponsors, label owners, journalists:{" "}
            <span className="italicPressrelease">
              Give more opportunities to women!
            </span>
            <br />
            Female festival curators, sponsors, label owners, journalists: Don't
            try to be the better men by only taking ‘risks’ on established, male
            artists!
            <span className="italicPressrelease">
              Give more women a chance!
            </span>
          </p>
          <p>
            We look forward to your response and positive developments in this
            cultural sector in the future. Please do not hesitate to{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              contact us
            </Link>{" "}
            if you have any questions regarding this issue.
          </p>
          <p>Here's to a brighter future for the arts.</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_EN.pdf"
              >
                download our statements as PDF
              </Link>
            </p>
            <br />
          </div>
        </div>
        <div id="spanish">
          <div className="centerPressrelease">
            <p>ESPAÑOL </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                Nota de prensa – 8 marzo 2013 – Día Internacional de la Mujer
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                Una llamada urgente para la representación de la mujer en el
                ámbito de la música electrónica y el arte digital
              </span>
            </p>
            <p>
              En referencia al reciente debate público sobre sexismo llevado a
              cabo en la red de comunicación alemana female:pressure, se ha
              decidido realizar una revisión por parte del colectivo, en cuanto
              a la representación de la mujer en el ámbito de la música
              electrónica y el arte digital. Por este motivo, exponemos el
              siguiente análisis de nuestro ambiente de trabajo actual.
            </p>
          </div>
          <p>
            female:pressure es una base de datos internacional y de apoyo en red
            que reúne a mujeres especializadas en música electrónica y arte
            digital: músicas, DJs, productoras e intérpretes; vocalistas;
            artistas visuales; representantes artísticos; propietarias de sellos
            discográficos; investigadoras y licenciadas en este ámbito. Somos
            más de 1100 componentes en 56 países, muchas de nosotras artistas
            profesionales, internacionalmente activas y especializadas en su
            propio campo.
          </p>
          <p>
            Las artistas que forman parte de female:pressure, operan en un
            ambiente aparentemente progresista de música electrónica y sus
            subculturas. Sin embargo, observamos que{" "}
            <span className="italicPressrelease">
              las mujeres tampoco están representadas en el ámbito de la
              producción e interpretación de música contemporánea
            </span>
            . Por este motivo, el equipo de female:pressure le invita a echar un
            vistazo a los hechos, y a visualizar de una manera más transparente
            los mecanismos de este mercado.
          </p>
          <p>
            Hemos observado las estadísticas en relación a la oferta de artistas
            en festivales, los lanzamientos que realizan los sellos
            discográficos y la presencia de la mujer en varias listas de los top
            100. Los resultados son impactantes y desalentadores, incluso para
            aquellas de nosotras que estamos profundamente involucradas en la
            escena.{" "}
            <span className="italicPressrelease">
              La mayoría de los festivales ‐ ya sean financiados con fondos
              públicos o no ‐ no muestran claramente ningún valor en asentar una
              proporción adecuada de mujeres artistas o de diversidad en
              general.
            </span>{" "}
            Esto es evidentemente aplicable a los sellos discográficos, ya sea
            en Alemania (epicentro de la música electrónica y de mujeres
            artistas) como en muchos otros países.{" "}
            <span className="italicPressrelease">
              Actualmente, un 10% de mujeres artistas puede considerarse por
              encima del promedio.
            </span>{" "}
            Creemos inaceptable que en el siglo XXI, aún nos encontremos siendo
            el único ejemplo femenino que actúa en un festival grande. Pensamos
            que nuestras colegas son inspiradoras y sentimos que a nuestro
            público también le gustaría escucharlas. Encontrarán los resultados
            de nuestra investigación hasta la fecha aquí:{" "}
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            Como colectivo, creemos que es fundamental{" "}
            <span className="italicPressrelease">
              crear conciencia sobre este problema y presionar hacia la
              diversidad en cuanto a la oferta de artistas en festivales y
              sellos discográficos
            </span>{" "}
            ‐ en términos de género, edad, cultura, etnia y (dis)capacidad. No
            queremos pensar que el motivo de los organizadores y promotores a la
            hora de programar exclusivamente a hombres es puramente misoginia.
            Preferimos llegar a la conclusión que lo hacen porque coincide con
            las convenciones sociales, porque quieren cuidar a su grupo de
            iguales y porque no tienen en cuenta las dimensiones socio-políticas
            en su selección. Hay más{" "}
            <span className="italicPressrelease">
              cuestiones relacionadas con la igualdad de oportunidades y de
              rendición de cuentas cuando los festivales están principalmente
              financiados por organismos que impulsan las artes
            </span>
            , que a su vez reciben ayuda financiera de una muestra
            representativa de la sociedad.
          </p>
          <p>
            <span className="italicPressrelease">
              Exigimos una nueva conciencia
            </span>
            ; una actitud que deje en claro que la falta de diversidad es un
            comportamiento mediocre, socialmente reaccionario y que en ningún
            caso podría llamarse visionario: no muestra el abanico de artistas
            fascinantes ni del arte de hoy ni del futuro. Realmente no hay
            excusa para la falta de visibilidad predominante de una amplia gama
            de artistas competentes y significativos.{" "}
            <span className="italicPressrelease">
              La oferta de artistas en festivales (especialmente aquellos que
              disfrutan de subsidio público) debería estar enfocada a mejorar la
              representación femenina en proporción con los artistas masculinos
            </span>
            , para así ser un mejor reflejo de la población que esperan servir.
          </p>
          <p>
            Nuestro trabajo es importante para nosotros como una manifestación
            de una cultura vital, una expresión de nuestro tiempo y nuestra
            contribución a este diálogo cultural. Por supuesto, también damos
            importancia a la calidad, al dominio de las herramientas para la
            producción y de los instrumentos, y a la sofisticación de nuestro
            sentido musical de expresión y estilo. Pero{" "}
            <span className="italicPressrelease">
              el punto crucial del progreso cultural y su mejoría radica en la
              interacción con un público experto
            </span>
            : presentación, desempeño, intercambio, comentarios, evaluación,
            publicación, representación, prueba y error, que son los pasos
            esenciales en el camino hacia el desarrollo de las artes y la
            creatividad.
          </p>
          <p>
            Vamos a ser francos ‐ ya es suficiente. En female:pressure{" "}
            <span className="italicPressrelease">
              pensamos que no hay justificación para más eventos musicales
              dominados por hombres
            </span>
            , que tan a menudo exhiben actuaciones mediocres gratificadas con un
            exceso de palmadas en la espalda.{" "}
            <span className="italicPressrelease">
              Necesitamos ‐ y el público que paga merece ‐ una diversidad
              estimulante y divertida.
            </span>
          </p>
          <p>
            A todos los organizadores de festivales, patrocinadores, dueños de
            sellos y periodistas les decimos:{" "}
            <span className="italicPressrelease">
              ¡bríndenle más oportunidades a las mujeres!
            </span>
            <br />Y a las mujeres organizadoras de festivales, patrocinadores,
            dueñas de sellos y periodistas les pedimos que no traten de ser los
            mejores hombres sólo por tomar riesgos en artistas masculinos
            establecidos.{" "}
            <span className="italicPressrelease">
              ¡Denle más oportunidades a las mujeres!
            </span>
          </p>
          <p>
            Esperamos su respuesta y un desarrollo positivo en el futuro de este
            sector cultural. Por favor, no dude en{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              contactar con nosotros
            </Link>{" "}
            si tiene alguna pregunta con respecto a este tema.
          </p>
          <p>De aquí a un futuro más brillante para las artes.</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_ES.pdf"
              >
                descarga nuestra nota de prensa en PDF
              </Link>
            </p>
            <br />
          </div>
        </div>
        <div id="french">
          <div className="centerPressrelease">
            <p>FRANÇAIS </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                Dossier de presse – 8 mars 2013 – Journée internationale de la
                femme
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                Un appel urgent: Place aux femmes dans la musique électronique
                et l'art numérique!
              </span>
            </p>
            <p>
              Suite au récent débat public sur le sexisme dans les médias
              allemands, female:pressure appelle à une remise en question
              collective de la représentation féminine dans le domaine des arts
              électroniques. Nous souhaitons contribuer par l'analyse de notre
              actuel environnement de travail.
            </p>
          </div>
          <p>
            female:pressure est un réseau de soutien et une base de donnée de
            femmes qui œuvrent dans le domaine de la musique électronique et des
            arts électroniques: DJs, réalisatrices de disques, interprètes de
            musique électronique (incluant "dance music"), chanteuses, artistes
            visuels, agentes de booking, directrices de labels, chercheurs et
            universitaires dans ces domaines. Sur 56 pays, nous avons 1100
            membres dont la plupart sont des artistes professionnelles
            internationales actives et reconnues dans leur domaine spécialisé.
          </p>
          <p>
            Les artistes du réseau female:pressure sont essentiellement actives
            dans la scène des musiques électroniques et ses sous-cultures qui se
            veulent progressives. Cependant, nous sommes bien obligées de
            constater que{" "}
            <span className="italicPressrelease">
              les femmes sont trop manifestement sous-représentées dans les
              domaines de la production et interprétation des musiques nouvelles
              et contemporaines
            </span>
            . Le groupe female:pressure voudrait vous inviter à parcourir les
            données rassemblées ici afin de nous aider à rendre plus
            transparents les mécanismes qui opèrent dans ce domaine en
            particulier.
          </p>
          <p>
            Nous avons étudié les statistiques de festivals, de parutions de
            labels ainsi que de la présence des femmes dans plusieurs listes qui
            regroupent un top 100 d'artistes. Ces résultats sont tout simplement
            choquants et bien plus désarmants pour nous qui sommes très
            impliquées professionnellement.{" "}
            <span className="italicPressrelease">
              La plupart des festivals – qu'ils soient financés par des fonds
              publics ou pas – ne se mettent à l'évidence aucune contrainte sur
              un pourcentage approprié à atteindre d'artistes femmes ou sur une
              plus grande diversité.
            </span>{" "}
            Et cela s'applique aussi aux catalogues des labels – que ce soit en
            Allemagne (un épicentre de la musique électronique et d'artistes
            femmes) ou ailleurs.{" "}
            <span className="italicPressrelease">
              Aujourd'hui, 10 % des artistes femmes peuvent être considérées
              comme supérieures à la moyenne.
            </span>{" "}
            Nous pensons qu'il est inacceptable qu'au 21ème siècle, nous soyons
            encore à constater que nous sommes parfois la seule femme figurant
            au programme d'un grand festival. Nous connaissons un grand nombre
            de collègues femmes tout aussi intéressantes les unes que les autres
            et nous pensons que le public par ailleurs très mixte, mérite
            d'entendre ces artistes. Veuillez trouver ici les résultats de nos
            recherches que nous avons menées jusqu'à présent:{" "}
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            En tant que collectif, notre point de vue est qu'il est crucial{" "}
            <span className="italicPressrelease">
              de soulever cette problématique et d'insister sur une plus grande
              diversité dans la programmation des festivals ainsi qu'au sein des
              labels
            </span>{" "}
            en terme de genre, d'âge, de culture, d'ethnicité et d'handicape.
            Nous refusons de penser que le motif des organisateurs à programmer
            exclusivement des artistes hommes et blancs reposent purement sur de
            la misogynie. Nous préférerions en conclure qu'ils agissent ainsi
            afin de se conformer aux conventions sociales, parce qu'ils veulent
            faire plaisir à leur entourage social ou peut-être parce qu'ils ne
            perçoivent pas la dimension politique et la portée sociale de leur
            choix. Plus troublantes encore sont{" "}
            <span className="italicPressrelease">
              la problématique de l'égalité des chances ainsi que la question de
              la responsabilité sociale puisque ces festivals sont soutenus par
              des subventions
            </span>{" "}
            qui sont elles-mêmes financées en grande partie par les
            contributions des citoyens, soit une tranche représentative de la
            société.
          </p>
          <p>
            <span className="italicPressrelease">
              Nous demandons une prise de conscience.
            </span>{" "}
            Un changement d'attitude qui établira clairement qu'un manque de
            diversité tel ne peut faire preuve que d'un manque d'inspiration, de
            paresse, voire de conservatisme aujourd'hui largement dépassé et ne
            peut en aucun cas se revendiquer visionnaire ni vouloir présenter
            une panoplie exaltante, nouvelle d'artistes innovants,
            représentative des arts d'aujourd'hui ou de demain. Il n'y a
            vraiment aucune excuse valable pour justifier ce manque flagrant de
            visibilité qui persiste pour des artistes aussi diverses,
            compétentes et intéressantes.{" "}
            <span className="italicPressrelease">
              Les programmations des festivals (et en particulier ceux qui
              bénéficient de financements publics) doivent tendre vers une plus
              grande représentation d'artistes féminines, une proportion égale
              d'artistes femme/homme
            </span>{" "}
            et ainsi refléter au mieux la population qu'ils tentent de toucher.
          </p>
          <p>
            Notre travail est important pour nous, il reflète la vitalité de la
            culture, l'expression de notre temps et notre contribution au
            dialogue avec la société. Bien sûr nous attachons une grande
            importance à la qualité de notre travail ainsi qu'au développement
            de nos outils de production, instruments, et raffinement de notre
            style.{" "}
            <span className="italicPressrelease">
              Mais le point crucial du développement culturel, de l'expansion et
              du perfectionnement demeure foncièrement lié à l'interaction
              possible avec un public aguerri
            </span>
            : performances, échanges, commentaires, évaluations, publications,
            représentations, jugements et erreurs sont les étapes essentielles
            du développement de la créativité de chacun.
          </p>
          <p>
            Soyons franches, nous en avons assez de constater ces faits. Pour
            female:pressure,{" "}
            <span className="italicPressrelease">
              il n'y a aucune justification pour cette représentation excessive
              des hommes. Nous réclamons et méritons – et le public qui paie sa
              place aussi – une diversité stimulante et divertissante!
            </span>
          </p>
          <p>
            Responsables de la programmation de festivals, sponsors, patrons de
            labels, journalistes:{" "}
            <span className="italicPressrelease">
              offrez d'avantage d'opportunités aux femmes!
            </span>
            <br />
            Femmes en charge de la programmation, chargées de mission, à la tête
            de structure de labels, journalistes: n'essayez pas d'être en
            compétition avec vos collègues hommes en ne vous risquant qu'à
            programmer des artistes hommes au profil déjà établi! Montrez-vous
            aussi à la hauteur de ce défi qui vous concerne, et{" "}
            <span className="italicPressrelease">
              donnez la chance à vos consœurs!
            </span>
          </p>
          <p>
            Nous attendons avec impatience votre réponse et espérons à l'avenir
            des suites positives dans le secteur culturel. N'hésitez pas à{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              prendre contact
            </Link>{" "}
            avec nous si vous avez de plus amples questions concernant ce sujet.
          </p>
          <p>À un meilleur futur dans les arts,</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_FR.pdf"
              >
                télécharge notre dossier en PDF
              </Link>
            </p>
            <br />
          </div>
        </div>
        <div id="italian">
          <div className="centerPressrelease">
            <p>ITALIANO </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                Comunicato stampa – 8 marzo 2013 – Giornata internazionale della
                Donna
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                Appello urgente: diamo più spazio alle donne nei settori della
                musica elettronica e delle arti digitali!
              </span>
            </p>
            <p>
              In seguito a un recente dibattito pubblico sul sessismo nei media
              tedeschi, female:pressure lancia un appello per una revisione
              collettiva del ruolo delle donne nella musica elettronica e nelle
              arti digitali. Il nostro contributo consiste in un’analisi delle
              nostre condizioni di lavoro.
            </p>
          </div>
          <p>
            female:pressure è un database e network internazionale di donne
            attive nel campo della musica elettronica e delle arti digitali:
            musiciste, dj, produttrici e interpreti, cantanti, artiste visuali,
            agenti di booking, proprietarie di etichette discografiche,
            ricercatrici e accademiche. Contiamo oltre 1100 membri in 56 paesi,
            molti dei quali sono artiste professioniste, attive in tutto il
            mondo nei loro ambiti di specializzazione.
          </p>
          <p>
            I membri del network di female:pressure operano all’interno della
            scena ‐ apparentemente progressista ‐ della musica elettronica e
            della cultura digitale. Tuttavia, emerge che{" "}
            <span className="italicPressrelease">
              le donne sono tutt’ora poco rappresentate nell’ambito della
              produzione e della performance musicale
            </span>
            . Il gruppo female:pressure vi invita quindi a dare un’occhiata ai
            fatti al fine di rendere i meccanismi di questo mercato più
            trasparenti.
          </p>
          <p>
            Abbiamo analizzato le line-up dei festival, le uscite discografiche
            e la presenza di donne in svariate top 100. I risultati sono
            sconvolgenti, persino per noi che siamo profondamente coinvolte
            nella scena.{" "}
            <span className="italicPressrelease">
              Sembra che per la maggioranza dei festival, sovvenzionati e non,
              non sia minimamente importante assicurare una quota appropriata di
              artiste donne o garantire la diversità in generale.
            </span>{" "}
            Ciò vale anche per le etichette discografiche in Germania, un
            epicentro della musica elettronica e di artiste donne, così come in
            molti altri paesi.{" "}
            <span className="italicPressrelease">
              Infatti, un tasso di donne artiste pari al 10% è oggi da
              considerarsi già al di sopra della media.
            </span>{" "}
            Reputiamo sia inaccettabile che nel XXI secolo capiti ancora di
            essere l’unica donna a esibirsi a un festival. Vedere le nostre
            colleghe lavorare ci ispira quotidianamente e siamo convinte che
            anche il pubblico desidererebbe vederle dal vivo. I risultati della
            nostra ricerca sono disponibili al seguente link:{" "}
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            E’ nostro obiettivo{" "}
            <span className="italicPressrelease">
              sensibilizzare il pubblico a questo problema e rivendicare una
              maggiore varietà nelle line-up dei festival e nei cataloghi delle
              etichette discografiche
            </span>{" "}
            ‐ varietà in termini di genere, età, identità culturale, e
            (dis)abilità. Non intendiamo accusare gli organizzatori e curatori
            di favorire solo artisti maschi e bianchi per pura misoginia.
            Piuttosto riteniamo che lo facciano per accordarsi alle convenzioni
            sociali, perché vogliono curare i contatti con i colleghi del
            settore e perché non considerano la dimensione socio-politica delle
            loro scelte.{" "}
            <span className="italicPressrelease">
              La responsabilità e le pari opportunità assumono ancora più
              importanza quando si tratta di ottenere finanziamenti pubblici
            </span>{" "}
            che indirettamente provengono da una larga sezione di tutte le fasce
            sociali.
          </p>
          <p>
            <span className="italicPressrelease">
              Noi rivendichiamo una nuova consapevolezza
            </span>
            , un atteggiamento che dimostri che la mancanza di diversità è priva
            di ispirazione e sinonimo di pigrizia, socialmente antiquata e per
            niente visionaria, dato che non rappresenta la vasta gamma di
            artiste di oggi e di domani, dotate di grande talento e capaci di
            regalare emozioni uniche. Questa predominante omogeneità non è in
            alcun modo giustificabile.{" "}
            <span className="italicPressrelease">
              Gli organizzatori dei festival ‐ specialmente quelli che
              beneficiano di contributi pubblici ‐ devono puntare a un miglior
              rapporto rappresentativo uomo-donna tra gli artisti
            </span>
            , in modo da rispecchiare meglio la società che intendono
            coinvolgere.
          </p>
          <p>
            La nostra musica ci sta a cuore: essa è infatti segno di una cultura
            vivace ed espressione dei nostri tempi e contribuisce inoltre al
            dialogo sociale. Naturalmente attribuiamo molta importanza alla
            qualità della nostra musica, alla padronanza dei mezzi di produzione
            e degli strumenti nonché alla raffinatezza dello stile e
            dell’espressione artistica. Ma{" "}
            <span className="italicPressrelease">
              l’essenziale nel progresso culturale e nel perfezionamento sta
              nell’interazione con un pubblico esperto
            </span>
            : suonare, scambiare idee, pubblicare, sperimentare, ottenere un
            feedback sono passi essenziali sul cammino della realizzazione
            artistica di ciascuno!
          </p>
          <p>
            Ci sono già abbastanza eventi musicali con predominanza maschile, in
            cui esibizioni spesso mediocri vengono onorate con reciproche pacche
            sulle spalle.{" "}
            <span className="italicPressrelease">
              Vogliamo ‐ e il pubblico pagante merita ‐ una rinfrescante e
              divertente varietà!
            </span>
          </p>
          <p>
            Organizzatori di festival, sponsor, proprietari di etichette,
            giornalisti:{" "}
            <span className="italicPressrelease">
              date più spazio alle donne!
            </span>
            <br />
            Donne organizzatrici di festival, sponsor, proprietarie di
            etichette, giornaliste: non cercate di competere con gli uomini
            puntando solo sugli artisti affermati!{" "}
            <span className="italicPressrelease">
              Date più occasioni alle donne!
            </span>
          </p>
          <p>
            Non vediamo l’ora di ricevere le vostre risposte e ci auguriamo che
            questo ambito culturale si sviluppi in modo positivo! Non esitate a{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              contattarci
            </Link>{" "}
            per qualsiasi domanda sull’argomento.
          </p>
          <p>Contribuiamo ad un brillante futuro delle arti!</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_IT.pdf"
              >
                scarica il nostro comunicato in formato PDF
              </Link>
            </p>
            <br />
          </div>
        </div>
        <div id="japanese">
          <div className="centerPressrelease">
            <p>日本語 </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                公式声明書 – 2013年3月8日 – 国際女性デー
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                現在の電子音楽およびデジタル・アートにおける女性の立場問題を考察する
              </span>
            </p>
            <p>
              最近のドイツのマスコミにおける女性差別問題関連の公開討論に引き続き：
              female:pressureは、デジタル・アートにおける女性の立場の総合的な改正を求める。ここに上記分野が抱え
              込む現在の社会的傾向の分析を記述する。
            </p>
          </div>
          <p>
            female:pressureは国際的なデータベースの基盤を制作し、またデジタル・アート分野で活動する女性芸術家
            の後援組織と称する。歌手、電子音楽（ダンス音楽を含む）のDJ、演出家、演奏家，映像作家、これらの分野
            の研究者や学者様々な分野の人材を含む我々は、56カ国で1100人以上の会員を持ち、その多くは各専門分野内
            で国際的に活躍する芸術家である。
          </p>
          <p>
            私達の作家は進歩を続けるデジタル・アートとそのサブカルチャーにおいて一見飛躍傾向にあるが、
            <span className="italicPressrelease">
              現
              代音楽の制作と演奏者の表現領域では文学など他の芸術分野と比較した場合、女性の比率が圧倒的に低いこと
              が示されている。
            </span>
            我々はこの事実をより明確に記述したい。
          </p>
          <p>
            過去の音楽祭の出演者一覧、レコード会社からの出版物およびいくつかのトップセールス100の統計結果は、深
            くこの分野に携わる我々にとっても衝撃的で失望に値するものであった。
            <span className="italicPressrelease">
              公的な助成を受けているか否
              かに関わらず、一概に言って多くの芸術祭において女性アーティストに対する正当な評価、また多様性が欠如し
              ている事は明らかである。
            </span>
            電子音楽と女性アーティストを多数排出している代表的国家であるドイツで
            さえも、多くの国と同様女性比率の低迷が見られる結果であった。
            <span className="italicPressrelease">
              現今、女性アーティストの割合の平均 が僅か10%ほどとなっている。
            </span>
            私達の作家のみが規模の大きい芸術祭で演奏する唯一の女性であること、
            それはこの21世紀においてあまりにも信じがたい事実だ。私達が知る多くの素晴らしい女性の芸術家達を、より
            多くの人々に紹介したい思いである。
            <br />
            （参考）統計結果：
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            我々は一つの団体として
            <span className="italicPressrelease">
              問題意識を高め、芸術祭やレコード会社に対して性別、年齢、文化、人種、能力
              障害を配慮した上での多様なラインナップを推進したい。
            </span>
            白人男性を中心に出演契約を行う主催者や学芸
            員の動機は単純な女性蔑視に起因していることを前提にはしていない。どちらかといえばある特定の方向性、観客
            を配慮する結果、彼らの選択に社会的·政治的側面が反映しないためで、一般的社会の慣習と一致している。しかし
            、
            <span className="italicPressrelease">
              その一般社会からの公的資金を受ける芸術祭団体は特に、芸術家に対する平等な機会の提供に焦点を当て、
              また問題視する責任があるのではないだろうか。
            </span>
          </p>
          <p>
            <span className="italicPressrelease">
              今現在新しい意識が求められる。
            </span>
            多様性の欠如は、凡庸且つ社会に反動的で怠惰であり、決して
            許されるものではない。今日活躍している作家、将来有望な芸術家を平等に提示していないのである。有能な芸術
            家の社会での参加性が欠如していることに反論の余地はない。
            <span className="italicPressrelease">
              芸術祭（特に公的な助成を受けている場合）
              における出演者の選出に当たっては、女性と男性の比率により平等性が与えられる事を目指したい。
            </span>
            それ
            によりこの社会における人口比率そのものに対して、より近い形が望めるのではないだろうか。
          </p>
          <p>
            我々の貢献は活力ある文化、時代の表現、声明の現象において重要である。もちろん音楽表現においての洗練され
            た手段手法、制作ツールや楽器の技術習得など専門的能力の開発は、私達芸術家が努力を必要とする問題だ。しか
            し
            <span className="italicPressrelease">
              文化の発展と向上は、評価能力に優れた聴衆との相互関係に左右される
            </span>
            ：演出、交換行為、反響、
            評価、表現、試行錯誤は技術や創造力を育てる上での基本的な過程である。
          </p>
          <p>
            披露されるパフォーマンスの多くが没個性的であるにも関わらず出演者同士が互いに栄光に浸り合う
            <span className="italicPressrelease">
              男性優
              位の電子音楽祭を、私達はもはやこれ以上求めていない。むしろ、より多様性に磨きをかけ、入場料を払って訪れ
              た観客に対しそれに見合う質の高さを提供することを目指したい。
            </span>
          </p>
          <p>
            芸術祭の主催者、スポンサー、レコード会社運営者、ジャーナリストへ　ー　
            <span className="italicPressrelease">
              女性に対しより多くの可能性を!
            </span>
            <br />
            女性の芸術祭の主催者、スポンサー、レコード会社運営社、ジャーナリストは、既にキャリアを確立した白人男性ア
            ーティストとの折衝を行う事のみで男性と競い合おうとしてはいけない。むしろ、
            <span className="italicPressrelease">
              より多くの女性にチャンスを!
            </span>
          </p>
          <p>
            上述に対する返答および今後この文化的な分野における前向きな進展を我々は期待している。また、この問題につい
            て質問があれば是非躊躇なく
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              ご連絡
            </Link>
            頂きたい。
          </p>
          <p>敬具</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_JP.pdf"
              >
                声明書のPDFダウンロード
              </Link>
            </p>
            <br />
          </div>
        </div>
        <div id="polish">
          <div className="centerPressrelease">
            <p>POLSKI </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                Oświadczenie prasowe – 8 marca 2013 – Międzynarodowy Dzień
                Kobiet
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                Pilny apel w kwestii reprezentacji kobiet w muzyce
                elektronicznej i w sztuce cyfrowej
              </span>
            </p>
            <p>
              Nawiązując do niedawnej debaty publicznej na temat seksizmu w
              niemieckich mediach, female:pressure wzywa do wspólnego przeglądu
              reprezentacji kobiet w muzyce elektronicznej i sztuce cyfrowej. W
              związku z tym pragniemy wnieść swój wkład w postaci analizy
              naszych obecnych warunków pracy.
            </p>
          </div>
          <p>
            female:pressure jest międzynarodową bazą danych i siecią wspierającą
            kobiety w dziedzinie muzyki elektronicznej i sztuki cyfrowej: DJki,
            producentki i performerki, wokalistki, artystki wizualne, agentki
            bookingowe, właścicielki wytwórni i labeli, badaczki, naukowcy i
            akademickie wykładowczynie zajmujące się powyższymi dziedzinami.
            Mamy ponad 1100 członkiń w 56 krajach, wiele z nich to profesjonalne
            artystki aktywne na scenie międzynarodowej.
          </p>
          <p>
            Członkinie sieci female:pressure działają w na pozór progresywnej
            scenie muzyki elektronicznej i jej odmian. Jednak, gdy porównać ją z
            innymi dziedzinami artystycznymi, okazuje się, że{" "}
            <span className="italicPressrelease">
              kobiety są notorycznie niedostatecznie reprezentowane w dziedzinie
              produkcji i realizacji współczesnej muzyki
            </span>
            . W związku z tym grupa female:pressure pragnie zaprosić do
            zapoznania się z faktami i sprawić, aby mechanizmy tego
            specyficznego rynku stały się bardziej przejrzyste.
          </p>
          <p>
            Przyjrzałyśmy się statystykom dotyczącym festiwalowym składom,
            wydawnictwom wytwórni i obecności kobiet na kilku listach 100
            najlepszych (top 100). Wyniki są szokujące i przygnębiające, właśnie
            dla nas, mocno zaangażowanych w scenę muzyczną.{" "}
            <span className="italicPressrelease">
              Większość festiwali ‐ czy to finansowanych ze środków publicznych,
              czy z innych źródeł ‐ z pewnością nie kładzie nacisku na
              zapewnienie odpowiedniej proporcji artystów obu płci czy
              różnorodności w ogóle.
            </span>{" "}
            To ewidetnie dotyczy również wydawnictw wytwórni muzycznych ‐ w
            Niemczech (epicentrum muzyki elektronicznej i artystów płci
            żenskiej), jak i w wielu innych krajach.{" "}
            <span className="italicPressrelease">
              Obecnie, proporcjonalnie 10% artystów płci żenskiej można uznać
              jako poziom powyżej średniej.
            </span>{" "}
            Uważamy, że jest nie do przyjęcia w XXI wieku, aby wciąż często
            okazywało się na dużym festiwalu, że jesteśmy jedyną występującą
            kobietą. Nasze koleżanki po fachu są dla nas inspirujące i czujemy,
            że publiczność również chciałaby je usłyszeć i zobaczyć je na
            scenie. Z wynikami naszych dotychczasowych badań można się zapoznać
            tutaj:{" "}
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            Jako kolektyw wierzymy, że{" "}
            <span className="italicPressrelease">
              zwiększenie świadomości na temat tego problemu i nacisk na większe
              zróżnicowanie list artystów na festiwalach i w wytwórniach
            </span>{" "}
            ‐ pod względem płci, wieku, pochodzenia etnicznego i kultury,
            (nie)sprawności, jest ważne. Nie chcemy zakładać, że intencją
            organizatorów i kuratorów jest angażowanie niemal wyłącznie artystów
            płci męskiej w wyniku czystego mizoginizmu. Zakładamy raczej, że
            robią to, ponieważ dopasowują się do społecznych konwencji, chcąc
            promować grupę rówieśników i nie uwzględniając
            społeczno-politycznego wymiaru swoich wyborów. Jest dużo więcej{" "}
            <span className="italicPressrelease">
              zagadnień dotyczących równości szans i odpowiedzialności
              społecznej, w szczególności gdy festiwale są w dużej mierze
              finansowane przez podmioty finansujące sztukę
            </span>
            , które z kolei otrzymują finansowy wsparcie od całego przekroju
            społeczeństwa.
          </p>
          <p>
            <span className="italicPressrelease">Żądamy nowej świadomości</span>
            , postawy, która wyraża jasno, że brak różnorodności jest banalne i
            niepostępowe, społecznie uwsteczniające i nie może w żadnym
            przypadku być traktowane jako wizjonerskie, ani jako prezentujące
            wachlarz ekscytujących artystów i sztuki naszych czasów i
            przyszłości. Naprawdę nie ma usprawiedliwienia dla jawnego
            powszechnie panującego braku różnorodności kompetentnych i
            ekscytujących artystów.{" "}
            <span className="italicPressrelease">
              Festiwalowe line-up’y (zwłaszcza te, które korzystają z
              finansowania publicznego) powinny dążyć do uwzględniania
              reprezentacji większej ilości artystów kobiet w stosunku do
              mężczyzn
            </span>{" "}
            odzwierciedlając w ten sposób populację, której mają nadzieję się
            przysłużyć.
          </p>
          <p>
            Nasze działania i praca są dla nas ważne, jako manifest kultury
            aktywnej, znak naszych czasów i nasz wkład w dialog kulturowy. My
            również przywiązujemy wagę do jakości, masteringu i wykończenia
            swoich instrumentów i narzędzi produkcyjnych, do zaawansowania
            naszych muzycznych środków wyrazu i stylu. Jednak{" "}
            <span className="italicPressrelease">
              kluczowym punktem postępu kulturowego i jego poprawy jest
              interakcja z doświadczoną publicznością
            </span>
            : performance, wymiana, reakcja, ocena, reprezentacja, próby i
            błędy, to podstawowe kroki w rozwoju własnego warsztatu i
            kreatywności.
          </p>
          <p>
            Bądźmy szczerzy ‐ wystarczy.{" "}
            <span className="italicPressrelease">
              female.pressure uważa, żenie ma uzasadnienia dla wydarzeń
              muzycznych bardziej zdominowanych przez mężczyzn. My i odbiorcy
              płacący za to, potrzebujemy i zasługujemy na orzeźwiającą i
              interesującą różnorodność!
            </span>
          </p>
          <p>
            Kuratorzy festiwali, sponsorzy, właściciele wytwórni, dziennikarze:{" "}
            <span className="italicPressrelease">
              dajcie więcej możliwości kobietom!
            </span>
            <br />
            Kobiety kuratorzy festiwali, sponsorzy, właściciele wytwórni,
            dziennikarze: Nie starajcie się być lepsze od mężczyzn jedynie przez
            ponoszenie "ryzyka" angażując uznanych artystów płci męskiej!{" "}
            <span className="italicPressrelease">
              Dajcie szansę większej grupie kobiet!
            </span>
          </p>
          <p>
            Czekamy na odpowiedź i pozytywne zmiany w tej dziedzinie kultury w
            przyszłości. Nie wahaj się z nami{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              skontaktować
            </Link>
            , jeśli masz jakiekolwiek pytania dotyczące tej kwestii.
          </p>
          <p>Za lepszą przyszłość sztuki.</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_PL.pdf"
              >
                Pobierz nasze oświadczenie jako PDF
              </Link>
            </p>
            <br />
          </div>
        </div>
        <div id="portugese">
          <div className="centerPressrelease">
            <p>PORTUGÊS </p>
            <div className="containerPressrelease">
              <Link
                href="http://femalepressure.wordpress.com/facts/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
              <div className="valignPressrelease">
                <span className="headlinePressrelease">
                  #femalepressure
                </span>{" "}
              </div>
              <Link
                href="http://femalepressure.wordpress.com/facts-graphic/"
                target="_blank"
              >
                <Image
                  className="dotsPressrelease"
                  src="/images/pressrelease/dots-180deg.gif"
                  alt="facts"
                  width="50"
                  height="50"
                />
              </Link>
            </div>
            <p>
              <span className="italicPressrelease">
                Comunicado de imprensa – 8 Março 2013 – Dia Internacional da
                Mulher
              </span>
            </p>
            <p>
              <span className="italicPressrelease">
                Um apelo urgente para a representação feminina na música
                electrónica e artes digitais
              </span>
            </p>
            <p>
              Na sequência do debate público recente sobre sexismo nas redes de
              comunicação alemã, a female:pressure decidiu realizar uma revisão
              por parte do colectivo, da representação feminina na música
              electrónica e nas artes digitais. Como tal, expomos a seguinte
              análise do nosso clima de trabalho atual.
            </p>
          </div>
          <p>
            A female:pressure é uma rede de apoio e uma base de dados
            internacional que reúne mulheres especializadas nos campos da música
            electrónica e artes digitais: músicas, DJs, produtoras, performers,
            vocalistas, artistas visuais, agentes, donas de editoras,
            investigadoras e licenciadas nestes campos. Somos mais de 1100
            membros em 56 países, a maioria das quais são artistas profissionais
            reconhecidas internacionalmente e ativas nas devidas áreas de
            especializaçáo.
          </p>
          <p>
            Os membros da rede da female:pressure operam no cenário ‐
            aparentemente progressista ‐ da música electr´nica e suas
            subculturas. No entanto, percebemos que{" "}
            <span className="italicPressrelease">
              as mulheres são notoriamente sub-representadas nas áreas da
              produção de música contemporânea assim como da performance
            </span>
            . Como tal, a female:pressure gostaria de convidá-lo/a a conhecer os
            factos e visualizar de uma forma mais transparente os mecanismos
            deste mercado.
          </p>
          <p>
            Procuramos estatísticas relativamente a Line-ups de festivais,
            lançamentos de editoras e o aparecimento de mulheres em várias
            listas (Ex. Top 100). Os resultados são chocantes e desanimadores,
            mesmo para as que estão profundamente envolvidas e ativas no
            mercado.
            <span className="italicPressrelease">
              A maioria dos festivais ‐ sejam ou não financiados por fundos
              públicos ‐ não têm qualquer preocupação na proporção adequada de
              artistas do sexo feminino ou com a diversidade no geral.
            </span>{" "}
            Esta situação também se aplica aos lançamentos das editoras ‐ não só
            na Alemanha (um epicentro da música electrónica e artistas do sexo
            feminino) mas também em muitos outros países.{" "}
            <span className="italicPressrelease">
              Hoje em dia, uma proporção de 10% de artistas do sexo feminino
              pode ser considerada acima da média.
            </span>{" "}
            Parece-nos inaceitável que no século XXI ainda seja possível sermos
            a única mulher a atuar num grande festival. Consideramos as nossas
            artistas/colegas femininas inspiradoras e sentimos que o público
            também gostará de as ouvir. Podem encontrar os resultados da
            pesquisa realizada até agora neste link:{" "}
            <Link
              className="clickLink"
              href="./PDFs/fempressreport-03-2013.pdf"
              target="_blank"
            >
              female:pressure report 03 | 2013
            </Link>
          </p>
          <p>
            Como colectivo, sentimos que é fundamental{" "}
            <span className="italicPressrelease">
              tomar consciência sobre este problema e pressionar para o aumento
              da diversidade quanto à oferta de artistas em festivais assim como
              nas editoras
            </span>{" "}
            ‐ em termos de género, idade, cultura, etnia e (in)capacidade. Não
            queremos pensar que o motivo dos organizadores e curadores
            agenciarem quase exclusivamente artistas masculinos reside na
            misoginia. Preferimos concluir que estas decisões são tomadas com
            base em convenções sociais ou dentro dos seus grupos de interesse.
            Mais preocupante ainda é o{" "}
            <span className="italicPressrelease">
              problema da igualdade de oportunidades e a questão da
              responsabilidade social, especialmente nos casos de festivais
              financiados por fundos públicos e contribuições dos cidadãos
            </span>
            , que por sua vez são uma amostra representativa da sociedade em que
            vivemos.
          </p>
          <p>
            <span className="italicPressrelease">
              Exigimos uma nova consciência
            </span>
            ; uma atitude que deixe claro que a falta de diversidade é um
            comportamento medíocre, socialmente reaccionário e que em nenhum
            caso poderia ser chamado se visionário: não mostra o leque de
            artistas fascinantes nem a arte de hoje e do futuro. Realmente não
            há desculpa para a falta de visibilidade predominante de uma ampla
            gama de artistas competentes e significativos.{" "}
            <span className="italicPressrelease">
              A oferta de artistas em festivais (especialmente aqueles que
              contam com subsídios públicos) deveria ser focada em melhorar a
              representação feminina em proporção aos artistas masculinos
            </span>
            , para assim ser um melhor reflexo da população que esperam servir.
          </p>
          <p>
            O nosso trabalho é importante para nós como forma de manifestação
            cultural, como uma expressão dos nossos tempos e como contribuição
            para este diálogo cultural. Claro que também atribuímos importância
            à qualidade, ao domínio das ferramentas de produção e dos
            instrumentos, à sofisticação dos nossos meios de expressão musical e
            estilos. Mas{" "}
            <span className="italicPressrelease">
              o ponto crucial do progresso cultural é a interação com um público
              cada vez mais especializado
            </span>
            : desempenho, intercãmbio, feedback, avaliação, tentativa e erro,
            publicação, representação são os passos essenciais no caminho para o
            desenvolvimento das artes e da criatividade.
          </p>
          <p>
            Sejamos francos ‐ já chega! Na female:pressure{" "}
            <span className="italicPressrelease">
              pensamos que não há razão para eventos musicais dominados por
              artistas masculinos
            </span>
            , que muitas vezes exibem atuações medíocres e ainda são agradecidos
            com uma palmada nas costas.
            <span className="italicPressrelease">
              Precisamos ‐ e o público que paga merece ‐ diversidade estimulante
              e divertida com qualidade.
            </span>
          </p>
          <p>
            A todos os organizadores de festivais, patrocinadores, donos de
            editoras e jornalistas:{" "}
            <span className="italicPressrelease">
              É preciso dar mais oportunidades às mulheres!
            </span>
            <br />E a todas as mulheres organizadoras de festivais,
            patrocinadoras, donas de editoras e jornalistas:{" "}
            <span className="italicPressrelease">
              Vamos dar às mulheres uma chance!
            </span>
          </p>
          <p>
            Esperamos a sua resposta e uma evolução positiva no futuro deste
            sector cultural. Por favor não hesite em{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              nos contactar
            </Link>{" "}
            se tiver alguma questão relativamente a este assunto.
          </p>
          <p>A um futuro mais brilhante para as artes,</p>
          <p>female:pressure</p>
          <div className="centerPressrelease">
            <Link className="clickLink" href="/">
              femalepressure.net
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://www.facebook.com/femalepressure"
              target="_blank"
            >
              facebook.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="http://femalepressure.wordpress.com/"
              target="_blank"
            >
              femalepressure.wordpress.com
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://soundcloud.com/femalepressure"
              target="_blank"
            >
              soundcloud.com/femalepressure
            </Link>
            <br />
            <Link
              className="clickLink"
              href="https://twitter.com/female_pressure"
              target="_blank"
            >
              twitter.com/female_pressure
            </Link>
            <br />
            <br />
            <Link href="/">
              <Image
                src="/fp-main-logo.svg"
                unoptimized={true}
                width="200"
                height="200"
                alt="female:pressure worldwide"
              />
            </Link>
            <p>
              <Link
                className="clickLink"
                href="./PDFs/femalepressure-statement_PT.pdf"
              >
                descarregar o nosso comunicado em PDF
              </Link>
            </p>
            <br />
          </div>
        </div>
      </section>
    </>
  )
}
