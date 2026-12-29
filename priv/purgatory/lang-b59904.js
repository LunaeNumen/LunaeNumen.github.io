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
['Use the score where you keep your films','On Filmweb, IMDb, Rotten Tomatoes or in your own notebook.']],
seven:['Why not just give it a 7?',[
['The same number for different reasons','One film gets a 7 for the music, another for the ending. Now they’re equal, though you judged them on completely different things. That isn’t fair. Here every film goes through the same questions, so you can compare the scores.'],
['Your 8 changes over the years','We mostly watch films that interest us, so nearly all of them get a 6, a 7 or an 8. What’s left of the scale is no, meh and yes, and it shifts as you change. Once, a film got an 8 because you watched it with friends and you were all thrilled. Ten years later it takes a completely different class of film to earn an 8, and the old one has lost its meaning. The questions here stay the same.'],
['You learn to see how a film is made','The questions ask about the light, the editing, the costumes or the silence between lines. In the next film they’re easier to notice, and so is the craftsmanship, even if you don’t love the film itself.']],
['thrilled, with friends','a different class of film']],
title:['Why doesn’t it ask for the title?','Because it doesn’t need to know. The questions are the same for every film, whichever one you have in mind.','There’s no list of films here, no ranking and no scores from other people, which could easily sway yours. You probably keep your list somewhere already. This app only helps you with the number.'],
obj:['Is the score objective?','Not entirely. You give the answers and you decide what counts more. But every film gets the same questions and is counted in the same way.','What the film meant to you personally is one of the nine categories, so it counts but doesn’t decide everything.','If you change the weights, new scores will be harder to compare with the old ones.'],
count:['How is the score counted?','Yes counts in full, Meh counts half and No counts nothing. Each category gets the average of its answers.','A category set to More weighs three times as much as one set to Less. Skip leaves it out.'],
bands:[['Damned','1 to 3'],['In limbo','4 to 6'],['Saved','7 to 10']],
saved:['What gets saved?','Your weights and the film you’re rating save by themselves. '+(p?'There’s no account to set up, and nobody else sees them.':'Nobody else sees them.')],
keep:[['Kept','When you close the app, restart the phone or have no internet.'],['Lost','When you clear the browser’s data or close a private window. Another phone or browser starts from scratch.'],['On iPhone','Safari may erase them after about a week without a visit. To keep them, add the app to your Home Screen. It saves separately from Safari, so set your weights there again.']],
ad:['Outwatch thy neighbour','Behold my <span>good-sister’s</span> app.','A contest for you and your friends: who watches the most <span>Oscar-nominated</span> films.','Open Oscars Mates'],
cred:['Credits',[['Pictures','Old prints from The Metropolitan Museum of Art, New York, and the Library of Congress, Washington. Public domain.'],['Typefaces','Grenze by Omnibus-Type. Pirata One by Rodrigo Fuenzalida and Nicolas Massi. SIL Open Font License.']],'Film Purgatory: The Last Judgement is not affiliated with Filmweb, IMDb, Rotten Tomatoes or the Academy.']})
},
/* Nazwy kategorii i kryteriów z „Opisu kryteriów”. Bez form zdradzających płeć osoby oceniającej. */
pl:{
line:[,'Na stos','Do piekła','Potępiony','W zawieszeniu','W czyśćcu','Ułaskawiony','Rozgrzeszony','Zbawiony','Diabelnie dobry','Kanonizowany'],
imp:['Pomiń','Mniej','Norma','Więcej'],ans:['Nie','Średnio','Tak'],
start:'Potępiony czy zbawiony? Wyrok należy do ciebie.',open:'Otwórz rozprawę',cont:'Wróć do rozprawy',back2:'Wróć do rozprawy',see:'Zobacz wyrok',another:'Osądź kolejny film',
weights:'Wagi',install:'Zainstaluj aplikację',fresh:'Nowy film',over:'Zacznij od nowa',about:'O aplikacji',ale:'Postaw mi piwo',swap:'Switch to English',
what:'Co waży najwięcej?',reset:'Reset',sets:'Gotowe zestawy',one:'Choć jedna musi się liczyć.',
back:'Wstecz',next:'Dalej',menu:'Menu',share:'Udostępnij',close:'Zamknij',answer:'Twoja odpowiedź',rateOn:'Wpisz ocenę w serwisie',
qOf:(a,b)=>`Pytanie ${a} z ${b}`,allOf:(a,b)=>`${a} z ${b} łącznie`,dec:s=>`${s.toFixed(2).replace('.',',')} na 10`,
cleared:'Odpowiedzi skasowane',undo:'Cofnij',not:'Nie w tej kategorii',
say(a,t){const low=s=>s.toLowerCase(),v=x=>x.length>1||x[0]=='Zdjęcia'?'liczą się':'liczy się',n=t.length,few=n>1&&n<5;
  if(a.length==1)return(v(a)=='liczą się'?'Liczą':'Liczy')+` się tylko ${low(a[0])}.`;if(n==a.length)return n==9?'Wszystkie liczą się tak samo.':'Wybrane liczą się tak samo.';
  const j=low(n>1?t.slice(0,-1).join(', ')+' i '+t.at(-1):t[0]);return j.length>28?`Najbardziej ${few?'liczą':'liczy'} się ${n} ${few?'kategorie':'kategorii'}.`:`Najbardziej ${v(t)} ${j}.`},
ios:(s,d)=>[`Dotknij ${s} w Safari. Jeśli nie widać tej ikony, dotknij najpierw ${d}.`,'Wybierz <b>Do ekranu głównego</b>.','Dotknij <b>Dodaj</b>.'],
android:d=>[`Dotknij ${d} w Chrome.`,'Wybierz <b>Zainstaluj</b> albo <b>Dodaj do ekranu głównego</b>.','Potwierdź.'],
desk:['W Chrome lub Edge kliknij ikonę instalacji na pasku adresu.','W Safari na Macu wybierz <b>Plik</b>, a potem <b>Dodaj do Docka</b>.'],
info:p=>({
is:['Co to jest Film Purgatory?','Kalkulator dla miłośników filmu. Odpowiadasz na krótkie pytania o obejrzany film, a aplikacja wylicza jedną uczciwą ocenę od&nbsp;1&nbsp;do&nbsp;10.'],
how:'Jak tego używać?',steps:[
['Wybierz, co liczy się najbardziej','Weź jeden z ośmiu gotowych zestawów albo ustal wagę każdej kategorii osobno. Robisz to raz, a później możesz ją zmienić.'],
['Obejrzyj film i odpowiadaj',`Jedno pytanie naraz: Tak, Średnio albo Nie. Najłatwiej zaraz po seansie, póki wszystko pamiętasz.${p?' Działa bez internetu, więc w kinie też.':''}`],
['Poznaj wyrok','Dostajesz ocenę od 1 do 10, a pod nią oceny poszczególnych kategorii.'],
['Wpisz ocenę tam, gdzie trzymasz swoje filmy','Na Filmwebie, IMDb, Rotten Tomatoes albo we własnym zeszycie.']],
seven:['Dlaczego nie dać po prostu siódemki?',[
['Ta sama ocena za zupełnie co innego','Jeden film dostaje siódemkę za muzykę, drugi za zakończenie. Wychodzi na to, że są równe, choć kryteria były kompletnie różne. To nie fair. Tutaj każdy film przechodzi przez te same pytania, więc oceny da się porównać.'],
['Twoja ósemka zmienia się z latami','Zwykle oglądamy filmy, które nas interesują, więc prawie wszystkie dostają 6, 7 albo 8. Ze skali zostaje tylko nie, średnio i tak, a do tego zmienia się ona razem z tobą. Kiedyś film dostał 8, bo oglądaliście go ze znajomymi i wszyscy się nim jarali. Dziesięć lat później na 8 zasługuje już zupełnie inny kaliber filmów, a tamta ósemka przestaje cokolwiek znaczyć. Tutaj pytania są zawsze te same.'],
['Uczysz się widzieć, jak film jest zrobiony','Pytania dotyczą światła, montażu, kostiumów czy ciszy między dialogami. W następnym filmie łatwiej zwrócić na nie uwagę i docenić rzemiosło, nawet jeśli sam film cię nie zachwyci.']],
['seans ze znajomymi','zupełnie inny kaliber']],
title:['Dlaczego nie pyta o tytuł?','Bo nie musi go znać. Pytania są takie same dla każdego filmu.','Nie ma tu listy filmów, rankingu ani cudzych ocen, które łatwo wpływają na własną. Swoją listę pewnie już gdzieś masz. Ta aplikacja pomaga tylko ustalić liczbę.'],
obj:['Czy ta ocena jest obiektywna?','Nie do końca. To ty odpowiadasz na pytania i decydujesz, co liczy się bardziej. Ale każdy film dostaje te same pytania i jest liczony w ten sam sposób.','Osobisty stosunek do filmu to jedna z dziewięciu kategorii, więc ma znaczenie, ale nie przesądza o wszystkim.','Jeśli zmienisz wagi, nowe oceny trudniej będzie porównać ze starymi.'],
count:['Jak liczy się ocena?','„Tak” to cały punkt, „Średnio” pół, a „Nie” zero. Ocena kategorii bierze się ze średniej jej odpowiedzi.','Kategoria ustawiona na „Więcej” waży trzy razy tyle co ustawiona na „Mniej”. „Pomiń” wyłącza ją z oceny.'],
bands:[['Potępiony','od 1 do 3'],['W czyśćcu','od 4 do 6'],['Zbawiony','od 7 do 10']],
saved:['Co się zapisuje?','Wagi i odpowiedzi o filmie, który właśnie oceniasz, zapisują się same. '+(p?'Nie trzeba zakładać konta i nikt inny ich nie widzi.':'Nikt inny ich nie widzi.')],
keep:[['Zostają','Po zamknięciu aplikacji, po ponownym włączeniu telefonu i bez internetu.'],['Znikają','Po wyczyszczeniu danych przeglądarki albo zamknięciu okna prywatnego. Na innym telefonie lub w innej przeglądarce zaczynasz od zera.'],['Na iPhonie','Safari może je skasować po mniej więcej tygodniu bez odwiedzin. Żeby zostały, dodaj aplikację do ekranu głównego. Zapisuje się tam osobno, więc ustaw wagi jeszcze raz.']],
ad:['Prześcignij bliźniego swego','Obacz aplikację mojej szwagierki.','Zawody dla ciebie i znajomych: kto obejrzy najwięcej filmów nominowanych do Oscara.','Otwórz Oscars Mates'],
cred:['Źródła',[['Ryciny','Dawne ryciny z The Metropolitan Museum of Art w Nowym Jorku i Biblioteki Kongresu w Waszyngtonie. Domena publiczna.'],['Kroje pisma','Grenze: Omnibus-Type. Pirata One: Rodrigo Fuenzalida i Nicolas Massi. SIL Open Font License.']],'Aplikacja Film Purgatory: The Last Judgement nie jest powiązana z Filmwebem, IMDb, Rotten Tomatoes ani amerykańską Akademią Filmową.']}),
vibes:[['Instynkt','Najpierw uczucia, potem szczegóły'],['Warsztat','Liczy się fachowa robota'],['Klimat','Nastrój i emocje przede wszystkim'],['Idea','Najważniejsze, co film ma do powiedzenia'],['Obraz','Najważniejsze są zdjęcia'],['Historia','Opowieść i aktorzy to podstawa'],['Immersja','Najważniejszy jest wiarygodny świat'],['Rozum','Samo rzemiosło, bez osobistych sympatii']],
// nazwa, skrót, wstęp, [kryterium, pytanie, co znaczy Tak], czego tu nie oceniać
cats:[
['Aktorstwo','','Jak wypadły role pierwszoplanowe i drugoplanowe.',[
['Pierwszy plan: wiarygodność','Czy główne role były wiarygodne?','Na ekranie widać było postać, a nie kogoś, kto ją gra.'],
['Pierwszy plan: ekspresja','Czy główne role cię poruszyły?','Z twarzy i gestów dało się odczytać, co postać czuje i dlaczego.'],
['Drugi plan: wiarygodność','Czy role drugoplanowe były wiarygodne?','Wypadły naturalnie i też widać było postacie, a nie grę.'],
['Drugi plan: ekspresja','Czy drugi plan dodał filmowi emocji?','Łatwo było wczuć się w te postacie.']],
['Charakter postaci','Wygląd aktorów','Fabuła']],
['Fabuła i scenariusz','Fabuła','Jak dobra jest historia i jak ją napisano.',[
['Spójność logiczna','Czy historia trzymała się kupy?','Nie miała przypadkowych luk. Jeśli coś było niejasne, to celowo.'],
['Oryginalność historii','Czy fabuła była oryginalna?','Była świeża i pomysłowa.'],
['Inteligencja','Czy film szanował inteligencję widza?','Zostawiał coś do odkrycia i nie tłumaczył wszystkiego.'],
['Celowość dialogów','Czy rozmowy coś wnosiły?','Popychały historię do przodu albo dodawały jej znaczenia.'],
['Język','Czy język pasował do świata filmu?','Słowa pasowały do postaci, miejsca i czasu.']],
['Tempo','Kompozycja opowieści']],
['Muzyka','','Muzyka i dźwięk oraz emocje, które budują.',[
['Motyw muzyczny','Czy muzyka ci się podobała?','Motyw przewodni albo cała ścieżka dźwiękowa broni się sama.'],
['Adekwatność atmosfery','Czy muzyka pasowała do filmu?','Wspierała sceny. Jeśli drażniła, to w jakimś celu.'],
['Efekty dźwiękowe','Czy dźwięki się sprawdziły?','Efekty brzmiały naturalnie, cisza miała cel, a aktorów było dobrze słychać.']],
['Emocje, które nie biorą się z muzyki ani dźwięku']],
['Nastrój','','Czy film jako całość wciąga w jeden, spójny nastrój.',[
['Kontekst powstawania','Czy film przenosił do swojego świata?','Jego czas, miejsce i kultura były żywe i wiarygodne.'],
['Oddziaływanie emocjonalne','Czy film utrzymał nastrój?','Napięcie, melancholia czy groza trwały i nic przypadkiem z nich nie wybijało.'],
['Spójność gatunkowa','Czy film sprawdził się w swoim gatunku?','Komedia bawiła, thriller trzymał w napięciu. Jeśli gatunki się mieszały, to celowo.']],
['Wzruszenie grą konkretnych aktorów','Emocje wywołane głównie muzyką lub dźwiękiem','Uroda zdjęć i światło','Budowa i tempo opowieści']],
['Scenografia','','Materialny świat filmu: dekoracje, miejsca, rekwizyty i kostiumy.',[
['Jakość scenografii','Czy scenografia była dobrze wykonana?','Dopracowano szczegóły i nic nie wyglądało tanio ani niedbale.'],
['Kostiumy','Czy kostiumy pasowały do postaci?','Mówiły coś o ich pozycji, charakterze albo relacjach.'],
['Klimat i adekwatność scenografii','Czy scenografia pasowała do historii?','Epoka i otoczenie były przekonujące.']],
['Kadrowanie i światło','Ogólny nastrój filmu','Symbolika miejsc','Budżet i rozmach']],
['Kompozycja','','Jak film jest ułożony w czasie.',[
['Struktura opowieści','Czy opowieść była dobrze zbudowana?','Początek wprowadzał, środek rozwijał, a zakończenie miało swój cel.'],
['Immersja','Czy kolejność scen wciągała?','Jedna scena prowadziła do drugiej, a akcenty padały we właściwym momencie.'],
['Tempo filmu','Czy film miał dobre tempo?','Nie pędził ani nie dłużył się bez powodu.'],
['Równowaga ciszy i dialogu','Czy cisza i dialogi były w równowadze?','Ciche chwile coś znaczyły, a słowa nie zastępowały tego, co można pokazać.']],
['Oryginalność historii','Emocje w pojedynczych scenach','Uroda montażu','Dźwięk, który budzi emocje']],
['Zdjęcia','','Strona wizualna: co widać i jak to pokazano.',[
['Światło','Czy światło służyło scenom?','Budowało nastrój i pokazywało to, co ważne.'],
['Montaż','Czy montaż był płynny?','Cięcia miały cel i nie rozpraszały.'],
['Efekty','Czy efekty pasowały do tego filmu?','Wyglądały na przemyślane i było widać, co się dzieje.'],
['Kolorystyka','Czy kolory pasowały do filmu?','Wzmacniały jego temat i nastrój.'],
['Kompozycje wizualne','Czy kadry były dobrze skomponowane?','Były przemyślane i oddawały to, co się dzieje.'],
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
