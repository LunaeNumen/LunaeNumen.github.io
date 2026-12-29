// Teksty aplikacji w dwóch językach. Domyślny angielski; pytania i zestawy po angielsku są w guide.js.
const TX={en:{
line:[,'Burn the reels','Cast into hell','Damned','On probation','In limbo','Let off','Forgiven','Saved','Damned good','Canonised'],
imp:['Skip','Less','Normal','More'],ans:['No','Meh','Yes'],
start:'Saved or damned? You be the judge.',open:'Open the trial',cont:'Continue the trial',back2:'Back to the trial',see:'See the verdict',another:'Judge another film',
weights:'Weights',install:'Install app',fresh:'New film',over:'Start over',about:'About',ale:'Buy me an ale',swap:'Switch to Polish',
what:'What counts most?',reset:'Reset',sets:'Ready-made sets',one:'At least one has to count.',
back:'Back',next:'Next',menu:'Menu',share:'Share',close:'Close',answer:'Your answer',rateOn:'Rate it on',
qOf:(a,b)=>`Question ${a} of ${b}`,allOf:(a,b)=>`${a} of ${b} in all`,dec:s=>`${s.toFixed(2)} out of 10`,
cleared:'Answers cleared',undo:'Undo',not:'Don’t rate here',
say(a,t){if(a.length==1)return`Only ${a[0]} counts.`;if(t.length==a.length)return`${a.length==9?'All nine':'These '+a.length} count the same.`;
  const j=t.length>1?t.slice(0,-1).join(', ')+' and '+t.at(-1):t[0];return j.length>38?`${t.length} categories count most.`:`${j} ${t.length>1?'count':'counts'} most.`},
ios:(s,d)=>[`Tap ${s} in Safari. If it’s hidden, tap ${d} first.`,'Choose <b>Add to Home Screen</b>.','Tap <b>Add</b>.'],
android:d=>[`Tap ${d} in Chrome.`,'Choose <b>Install</b> or <b>Add to Home screen</b>.','Confirm.'],
desk:['In Chrome or Edge, click the install icon in the address bar.','In Safari on a Mac, choose <b>File</b>, then <b>Add to Dock</b>.'],
info:p=>({
is:['What is Film Purgatory?','A calculator for film lovers. You answer short questions about a film you’ve seen, and it works out one fair score from 1&nbsp;to&nbsp;10.'],
how:'How do I use it?',steps:[
['Choose what counts most','Take one of the eight ready-made sets, or decide about each category yourself. You only do this once, and you can change it later.'],
['Watch a film and answer',`One question at a time: Yes, Meh or No. It’s easiest right after the film, while you still remember it.${p?' It works without internet, so the cinema is fine too.':''}`],
['Read the verdict','You get a score from 1 to 10, and below it a score for each category.'],
['Use the score where you keep your films','On Filmweb, IMDb, Rotten Tomatoes or on your own parchment, if you are lettered.']],
why:[
['Why not just give it a 7?','Not all sevens are equal.','You give one film a 7 because you loved the music. Another gets a 7 for its great ending. The scores are the same, but each is for something else, so you can’t tell which film was better. Here both go through the same questions, and only then is it fair to compare them.'],
['An eight at the feast is a six by the hearth','','You mostly pick films that interest you, so nearly all of them get a 6, a 7 or an 8. In practice 6 means no, 7 means meh and 8 means yes. The other seven fields of the scale lie fallow, and nobody has heard of crop rotation.','You change, too. Ten years ago a film got an 8 because you saw it at a feast and the whole company roared with laughter. Today you watch it alone, minding your aching back more than the plot. It’s the same film, but it wouldn’t get an 8 any more, for not even a dancing bear can cheer aching bones. So the old score doesn’t tell you much. Here the questions never change, which makes new scores easier to compare with old ones.'],
['Even an ass sees well by candlelight','','You learn to look, because the questions also cover things that are easy to miss: the light, the editing, the costumes, the silence between lines. In the next film you start looking for them without a prompt. That way you can appreciate good craftsmanship even when the film drags on like a Lenten sermon.'],
['Why doesn’t it ask for the title?','Because justice is blind.','The questions are the same for every film, so the app doesn’t need to know which one it is.','There’s no list of films here, no ranking and no scores from other people, which could easily sway yours. You probably keep your list somewhere already. This app only helps you with the number.'],
['Is the score objective?','Every fool admires his own reflection.','So not entirely. You give the answers and you decide what counts more. But every film gets the same questions and is counted in the same way.','What the film meant to you personally is one of the nine categories, so it counts but doesn’t decide everything.','If you change the weights, new scores will be harder to compare with the old ones.']],
eights:['for a merry feast','for a truly good film'],
count:['How is the score counted?','Yes counts in full, Meh counts half and No counts nothing. Each category gets the average of its answers.','A category set to More weighs three times as much as one set to Less. Skip leaves it out.'],
bands:[['Damned','1 to 3'],['In limbo','4 to 6'],['Saved','7 to 10']],
saved:['What gets saved?','Your weights and the film you’re rating save by themselves. '+(p?'There’s no account to set up, and nobody else sees them.':'Nobody else sees them.')],
keep:[['Kept','When you close the app, restart the phone or have no internet.'],['Lost','When you clear the browser’s data or close a private window. Another phone or browser starts from scratch.'],['On iPhone','Safari may erase them after about a week without a visit. To keep them, add the app to your Home Screen. It saves separately from Safari, so set your weights there again.']],
ad:[['Outwatch','thy','neighbour'],'Behold my <span>good-sister’s</span> app.','A contest for you and your friends: who watches the most <span><em>Oscar</em>-nominated</span> films.','Open Oscars Mates'],
cred:['Credits',[['Pictures','Old prints from The Metropolitan Museum of Art, New York, and the Library of Congress, Washington. Public domain.'],['Typefaces','Grenze by Omnibus-Type. Pirata One by Rodrigo Fuenzalida and Nicolas Massi. SIL Open Font License.']],'Film Purgatory: The Last Judgement is not affiliated with Filmweb, IMDb, Rotten Tomatoes or the Academy.'],
contact:'Contact'})
},
/* Nazwy kategorii i kryteriów z „Opisu kryteriów”. Bez form zdradzających płeć osoby oceniającej. */
pl:{
line:[,'Na stos','Do piekła','Potępion','W zawieszeniu','W czyśćcu','Ułaskawion','Rozgrzeszon','Zbawion','Diabelnie dobry','Kanonizowan'],
imp:['Pomiń','Mniej','Norma','Więcej'],ans:['Nie','Średnio','Tak'],
start:'Potępiony czy zbawiony? Wyrok należy do ciebie.',open:'Otwórz rozprawę',cont:'Wróć do rozprawy',back2:'Wróć do rozprawy',see:'Zobacz wyrok',another:'Osądź kolejny film',
weights:'Wagi',install:'Zainstaluj aplikację',fresh:'Nowy film',over:'Zacznij od nowa',about:'O aplikacji',ale:'Grosza daj błaznowi',swap:'Switch to English',
what:'Co waży najwięcej?',reset:'Reset',sets:'Gotowe zestawy',one:'Przynajmniej jedna kategoria musi się liczyć.',
back:'Wstecz',next:'Dalej',menu:'Menu',share:'Udostępnij',close:'Zamknij',answer:'Twoja odpowiedź',rateOn:'Wpisz ocenę w serwisie',
qOf:(a,b)=>`Pytanie ${a} z ${b}`,allOf:(a,b)=>`${a} z ${b} łącznie`,dec:s=>`${s.toFixed(2).replace('.',',')} na 10`,
cleared:'Odpowiedzi skasowane',undo:'Cofnij',not:'Czego tu nie oceniać',
say(a,t){const low=s=>s.toLowerCase(),v=x=>x.length>1||x[0]=='Zdjęcia'?'liczą się':'liczy się',n=t.length,few=n>1&&n<5;
  if(a.length==1)return(v(a)=='liczą się'?'Liczą':'Liczy')+` się tylko ${low(a[0])}.`;if(n==a.length)return n==9?'Wszystkie liczą się tak samo.':'Wybrane liczą się tak samo.';
  const j=low(n>1?t.slice(0,-1).join(', ')+' i '+t.at(-1):t[0]);return j.length>28?`Najbardziej ${few?'liczą':'liczy'} się ${n} ${few?'kategorie':'kategorii'}.`:`Najbardziej ${v(t)} ${j}.`},
ios:(s,d)=>[`Dotknij ${s} w Safari. Jeśli nie widać tej ikony, dotknij najpierw ${d}.`,'Wybierz <b>Do ekranu głównego</b>.','Dotknij <b>Dodaj</b>.'],
android:d=>[`Dotknij ${d} w Chrome.`,'Wybierz <b>Zainstaluj</b> albo <b>Dodaj do ekranu głównego</b>.','Potwierdź.'],
desk:['W Chrome lub Edge kliknij ikonę instalacji na pasku adresu.','W Safari na Macu wybierz <b>Plik</b>, a potem <b>Dodaj do Docka</b>.'],
info:p=>({
is:['Co to jest Film Purgatory?','Kalkulator dla miłośników filmu. Odpowiadasz na krótkie pytania o obejrzany film, a aplikacja wylicza jedną uczciwą ocenę od&nbsp;1&nbsp;do&nbsp;10.'],
how:'Jak tego używać?',steps:[
['Wybierz, co liczy się najbardziej','Weź jeden z ośmiu gotowych zestawów albo ustal wagę każdej kategorii osobno. Wystarczy zrobić to raz, a później można wszystko zmienić.'],
['Obejrzyj film i odpowiedz na pytania',`Pojawiają się po jednym, a do wyboru masz Tak, Średnio albo Nie. Najłatwiej zrobić to zaraz po seansie, póki wszystko pamiętasz.${p?' Działa bez internetu, więc w kinie też.':''}`],
['Poznaj wyrok','Dostajesz ocenę od 1 do 10, a pod nią oceny poszczególnych kategorii.'],
['Wpisz ocenę tam, gdzie zapisujesz obejrzane filmy','Na Filmwebie, IMDb, Rotten Tomatoes albo na własnym pergaminie, jeśli jesteś osobą piśmienną.']],
why:[
['Dlaczego nie dać po prostu siódemki?','Siódemka siódemce nierówna.','Jednemu filmowi dajesz 7, bo zachwyciła cię muzyka. Drugiemu też 7, bo miał świetne zakończenie. Oceny są równe, choć każda jest za coś innego, więc nie wiadomo, który film był lepszy. Tutaj oba przechodzą przez te same pytania i dopiero wtedy można je uczciwie porównać.'],
['Co na biesiadzie ósemka, to w samotności szóstka','','Zwykle wybierasz filmy, które cię interesują, więc prawie każdy dostaje 6, 7 albo 8. W praktyce 6 znaczy „nie”, 7 „średnio”, a 8 „tak”. Pozostałe siedem pól skali leży odłogiem, a o płodozmianie nikt nie słyszał.','Do tego zmieniasz się ty. Dziesięć lat temu film dostał 8, bo leciał na biesiadzie i cała kompania ryczała ze śmiechu. Dziś oglądasz go w samotności i bardziej niż fabuła zajmuje cię to, że strzyka ci w krzyżu. Film jest ten sam, ale ósemki już by nie dostał, bo kogo w kościach łupie, tego i tańczący niedźwiedź nie rozbawi. Tamta ocena niewiele więc mówi. Tutaj pytania są zawsze te same, dlatego nowe oceny łatwiej porównać ze starymi.'],
['I osioł przejrzy, gdy mu świecę postawić','','Uczysz się patrzeć, bo pytania dotyczą także tego, co łatwo przeoczyć: światła, montażu, kostiumów, ciszy między dialogami. Przy następnym filmie zaczynasz szukać tego bez podpowiedzi. Dzięki temu docenisz dobre rzemiosło nawet wtedy, gdy film ciągnie się jak kazanie w Wielki Post.'],
['Dlaczego nie pyta o tytuł?','Bo sprawiedliwość jest ślepa.','Pytania są takie same dla każdego filmu, więc aplikacja nie musi wiedzieć, który oceniasz.','Nie ma tu listy filmów ani rankingu. Nie ma też cudzych ocen, bo łatwo się nimi zasugerować. Swoją listę pewnie prowadzisz już gdzie indziej, a ta aplikacja pomaga tylko ustalić ocenę.'],
['Czy ta ocena jest obiektywna?','Każdy błazen swoje odbicie chwali.','Więc nie do końca. To ty odpowiadasz na pytania i decydujesz, co liczy się bardziej. Za to każdy film dostaje te same pytania, a ocena zawsze jest liczona w ten sam sposób.','Osobisty stosunek do filmu to jedna z dziewięciu kategorii, więc ma znaczenie, ale nie przesądza o wszystkim.','Jeśli zmienisz wagi, nowe oceny trudniej będzie porównać ze starymi.']],
eights:['za udaną biesiadę','za świetny film'],
count:['Jak liczona jest ocena?','„Tak” to cały punkt, „Średnio” to pół, a „Nie” to zero. Ocena kategorii jest średnią z odpowiedzi.','Kategoria ustawiona na „Więcej” waży trzy razy tyle co kategoria ustawiona na „Mniej”. Ustawiona na „Pomiń” nie liczy się wcale.'],
bands:[['Potępion','od 1 do 3'],['W czyśćcu','od 4 do 6'],['Zbawion','od 7 do 10']],
saved:['Co się zapisuje?','Wagi i odpowiedzi dotyczące filmu, który właśnie oceniasz, zapisują się same. '+(p?'Nie trzeba zakładać konta. Nikt poza tobą ich nie widzi.':'Nikt poza tobą ich nie widzi.')],
keep:[['Zostają','Gdy zamkniesz aplikację, wyłączysz telefon albo nie masz internetu.'],['Znikają','Gdy wyczyścisz dane przeglądarki albo zamkniesz okno prywatne. Na innym telefonie lub w innej przeglądarce zaczynasz od zera.'],['Na iPhonie','Safari może je skasować, jeśli nie zaglądasz tu mniej więcej przez tydzień. Żeby temu zapobiec, dodaj aplikację do ekranu głównego. Wszystko zapisuje się tam osobno, więc ustaw wagi jeszcze raz.']],
ad:[['Prześcignij','bliźniego','swego'],'Obacz aplikację mojej zełwy*.','Zawody dla ciebie i znajomych: kto obejrzy najwięcej filmów nominowanych do <em>Oscara</em>.','Otwórz Oscars Mates','*zełwa - siostra męża'],
cred:['Źródła',[['Ryciny','Dawne ryciny z Metropolitan Museum of Art w Nowym Jorku i z Biblioteki Kongresu w Waszyngtonie. Domena publiczna.'],['Kroje pisma','Grenze: Omnibus-Type. Pirata One: Rodrigo Fuenzalida i Nicolas Massi. SIL Open Font License.']],'Aplikacja Film Purgatory: The Last Judgement nie jest powiązana z Filmwebem, IMDb, Rotten Tomatoes ani amerykańską Akademią Filmową.'],
contact:'Kontakt'}),
vibes:[['Instynkt','Najpierw uczucia, potem szczegóły'],['Warsztat','Liczy się fachowa robota'],['Klimat','Nastrój i emocje przede wszystkim'],['Idea','Najważniejsze, co film ma do powiedzenia'],['Obraz','Najważniejsze są zdjęcia'],['Historia','Opowieść i aktorzy to podstawa'],['Immersja','Najważniejszy jest wiarygodny świat'],['Rozum','Samo rzemiosło, bez osobistych sympatii']],
// nazwa, skrót, wstęp, [kryterium, pytanie, co znaczy Tak], czego tu nie oceniać
cats:[
['Aktorstwo','','Jak wypadły role pierwszoplanowe i drugoplanowe.',[
['Pierwszy plan: wiarygodność','Czy główne role były wiarygodne?','Na ekranie widać było postać, a nie kogoś, kto ją gra.'],
['Pierwszy plan: ekspresja','Czy główne role cię poruszyły?','Z twarzy i gestów dało się odczytać, co postać czuje i dlaczego.'],
['Drugi plan: wiarygodność','Czy role drugoplanowe były wiarygodne?','Wypadły naturalnie. Tu też widać było postacie, a nie aktorów.'],
['Drugi plan: ekspresja','Czy drugi plan dodał filmowi emocji?','Łatwo było wczuć się w te postacie.']],
['Charakter postaci','Wygląd aktorów','Fabuła']],
['Fabuła i scenariusz','Fabuła','Jak dobra jest historia i jak ją napisano.',[
['Spójność logiczna','Czy historia trzymała się kupy?','Nie było w niej przypadkowych luk. Jeśli coś było niejasne, to celowo.'],
['Oryginalność historii','Czy fabuła była oryginalna?','Była świeża i pomysłowa.'],
['Inteligencja','Czy film szanował inteligencję widza?','Zostawiał coś do odkrycia i nie tłumaczył wszystkiego.'],
['Celowość dialogów','Czy rozmowy coś wnosiły?','Popychały historię do przodu albo dodawały jej znaczenia.'],
['Język','Czy język pasował do świata filmu?','Słowa pasowały do postaci, miejsca i czasu.']],
['Tempo','Kompozycja opowieści']],
['Muzyka','','Muzyka i dźwięk oraz emocje, które budują.',[
['Motyw muzyczny','Czy muzyka ci się podobała?','Motyw przewodni albo cała ścieżka dźwiękowa broni się także bez obrazu.'],
['Adekwatność atmosfery','Czy muzyka pasowała do filmu?','Wspierała sceny. Jeśli drażniła, to celowo.'],
['Efekty dźwiękowe','Czy dźwięk się sprawdził?','Efekty brzmiały naturalnie, cisza miała cel, a aktorów było dobrze słychać.']],
['Emocje, które nie biorą się z muzyki ani dźwięku']],
['Nastrój','','Czy cały film wciąga w jeden spójny nastrój.',[
['Kontekst powstawania','Czy film przenosił cię do swojego świata?','Jego czas, miejsce i kultura były żywe i wiarygodne.'],
['Oddziaływanie emocjonalne','Czy film utrzymał nastrój?','Napięcie, melancholia czy groza nie słabły bez powodu.'],
['Spójność gatunkowa','Czy film sprawdził się w swoim gatunku?','Komedia bawiła, thriller trzymał w napięciu. Jeśli gatunki się mieszały, to celowo.']],
['Wzruszenie grą konkretnych aktorów','Emocje wywołane głównie muzyką lub dźwiękiem','Uroda zdjęć i światło','Budowa i tempo opowieści']],
['Scenografia','','Materialny świat filmu: dekoracje, miejsca, rekwizyty i kostiumy.',[
['Jakość scenografii','Czy scenografia była dobrze wykonana?','Szczegóły były dopracowane i nic nie wyglądało tanio ani niedbale.'],
['Kostiumy','Czy kostiumy pasowały do postaci?','Mówiły coś o ich pozycji, charakterze albo relacjach.'],
['Klimat i adekwatność scenografii','Czy scenografia pasowała do historii?','Epoka i otoczenie były przekonujące.']],
['Kadrowanie i światło','Ogólny nastrój filmu','Symbolika miejsc','Budżet i rozmach']],
['Kompozycja','','Jak film jest ułożony w czasie.',[
['Struktura opowieści','Czy opowieść była dobrze zbudowana?','Początek wprowadzał w historię, środek ją rozwijał, a zakończenie nie było przypadkowe.'],
['Immersja','Czy kolejność scen wciągała?','Jedna scena prowadziła do drugiej, a akcenty padały we właściwym momencie.'],
['Tempo filmu','Czy film miał dobre tempo?','Nie pędził ani nie dłużył się bez powodu.'],
['Równowaga ciszy i dialogu','Czy cisza i dialogi były w równowadze?','Ciche chwile coś znaczyły, a słowa nie zastępowały tego, co można było pokazać.']],
['Oryginalność historii','Emocje w pojedynczych scenach','Uroda montażu','Dźwięk, który budzi emocje']],
['Zdjęcia','','Strona wizualna: co widać i jak to pokazano.',[
['Światło','Czy światło służyło scenom?','Budowało nastrój i pokazywało to, co ważne.'],
['Montaż','Czy montaż był płynny?','Cięcia miały cel i nie rozpraszały.'],
['Efekty','Czy efekty pasowały do tego filmu?','Wyglądały na przemyślane i było widać, co się działo.'],
['Kolorystyka','Czy kolory pasowały do filmu?','Wzmacniały jego temat i nastrój.'],
['Kompozycje wizualne','Czy kadry były dobrze skomponowane?','Były przemyślane i dobrze oddawały to, co się działo.'],
['Praca kamery','Czy kamera pomagała opowiadać historię?','Pozwalała lepiej zrozumieć postacie i miała własny styl.']],
['Projekt scenografii i kostiumów','Rola montażu w opowieści','Ogólny nastrój filmu','Technika dla samej techniki']],
['Treść','','O czym film jest naprawdę i czy dobrze to przekazuje.',[
['Filozofia i przesłanie','Czy film dał ci do myślenia?','Przesłanie było jasne i głęboko przemyślane.'],
['Realizacja założenia filmu','Czy film osiągnął to, co zamierzał?','Jego myśl wybrzmiała mocno, bez manipulowania widzem.']],
['Własna przyjemność albo nuda','Jakość techniczna','Mechanika fabuły','To, czy zgadzasz się z przesłaniem']],
['Osobisty stosunek','','W pełni subiektywnie. Zapomnij o jakości i oceń własne zaangażowanie.',[
['Rozrywka','Czy dobrze ci się to oglądało?','Film wciągał albo bawił i warto do niego wrócić lub go polecić.'],
['Zainteresowanie tematem','Czy interesował cię temat?','To, o czym jest film, było ci bliskie.'],
['Osobiste emocje','Czy film poruszył cię osobiście?','Wzruszył, zaniepokoił albo został z tobą na dłużej.']],
['Obiektywne rzemiosło','Umiejętności twórców','Głębia tematu','Znaczenie artystyczne lub kulturowe']]]
}};
// Jednoliterowe słowa nie zostają na końcu wiersza.
const tie=v=>typeof v=='string'?v.replace(/(^|[\s(„])([aiouwz]) (?=\S)/gi,'$1$2\u00a0').replace(/(\u00a0)([aiouwz]) (?=\S)/gi,'$1$2\u00a0'):Array.isArray(v)?v.map(tie):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,tie(x)])):typeof v=='function'?(...a)=>tie(v(...a)):v;
TX.pl=tie(TX.pl);
TX.en.vibes=VIBES.map(v=>v.slice(0,2));
TX.en.cats=CATS.map(c=>[c.n,c.s,c.lead,c.c.map(k=>[k[0],k[1],k[3]]),c.not]);
const KEYS=VIBES.map(v=>v[0].toLowerCase()); // nazwy plików ikon
let T=TX.en;
function speak(l){T=TX[l]||TX.en;document.documentElement.lang=T==TX.pl?'pl':'en';
  CATS.forEach((c,i)=>{const[n,s,lead,k,not]=T.cats[i];Object.assign(c,{n,s,lead,not,c:k.map(([a,q,h])=>[a,q,0,h])})});VIBES.forEach((v,i)=>[v[0],v[1]]=T.vibes[i])}
