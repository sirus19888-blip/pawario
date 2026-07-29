# Jakie zdjęcia znaleźć

## Stan bieżący

Cztery miejsca mają zatwierdzone zdjęcie, pięć zostaje przy ilustracji
wektorowej. Selekcja jest zapisana w mapie `FILES` w `scripts/fetch-photos.mjs`
wraz z powodem odrzucenia każdego z pozostałych.

| Miejsce | Zdjęcie | Powód |
|---|---|---|
| Przełęcz Hải Vân | ✅ Tuabiht Rellahcs, CC BY 2.0 | serpentyna + wybrzeże + bunkier, poziome |
| Plaża Mỹ Khê | ✅ Christophe95, CC BY-SA 4.0 | łuk plaży, panorama, Sơn Trà w tle |
| Most Smoczy | ✅ Daderot, CC0 1.0 | noc, pełna rozpiętość, odbicie |
| Targ Hàn | ✅ Daderot, CC0 1.0 | wnętrze hali, stoiska, ruch |
| Złoty Most | ilustracja | nie jest to ujęcie „dwie dłonie", stacja kolejki w kadrze |
| Góry Marmurowe | ilustracja | zbyt ciemne, otwór ze światłem przy krawędzi kadru |
| Hội An | ilustracja | pionowe — po przycięciu na poziom awansuje od ręki |
| Muzeum Cham | ilustracja | pionowe, płaskie światło, prześwietlona ściana |
| Sơn Trà / Pani Budda | ilustracja | pionowe + rozpoznawalne twarze na pierwszym planie |

Zasada: **przeciętne zdjęcie wygląda gorzej niż świadoma ilustracja**, a zdjęcie
źle przycięte wygląda gorzej niż jedno i drugie.

### Uwaga o ShareAlike (dotyczy Mỹ Khê)

Zdjęcie Mỹ Khê jest na CC BY-SA 4.0, a klauzula ShareAlike obejmuje **utwory
zależne**. Aplikacja jest tu po bezpiecznej stronie: plik jest serwowany
**nieprzerobiony**, a kadrowanie do 16:10 / 21:9 robi przeglądarka przez
`object-fit: cover`. To kadrowanie prezentacyjne — tak jak oglądanie zdjęcia
w ramce — a nie zapisanie nowej, przyciętej wersji pliku.

Gdybyś kiedyś wypalił kadr na stałe w pliku, powstałby utwór zależny i ta
konkretna przycięta wersja musiałaby być udostępniona na CC BY-SA 4.0 lub
licencji zgodnej.

Częste nieporozumienie warte odnotowania: ShareAlike **nie zaraża całej
aplikacji**. Objęte byłoby wyłącznie przerobione zdjęcie, nie kod ani
pozostałe treści.

---


Lista dla osoby ręcznie dobierającej zdjęcia. Jeśli chcesz to zrobić
automatycznie, uruchom `npm run fetch-photos` — skrypt sam przeszuka Wikimedia
Commons, sam odfiltruje licencje i sam zapisze atrybucję. Ta lista jest po to,
żeby wybrać *lepsze* kadry niż algorytm.

---

## Wymagania techniczne (wspólne dla wszystkich)

Aplikacja kadruje zdjęcia przez `object-fit: cover` w trzech proporcjach:
**16:10** (karty), **16:11** (hero na stronie głównej) i **16:9 → 21:9**
(nagłówek strony miejsca). To znaczy, że jedno zdjęcie musi przetrwać przycięcie
od kwadratowego-ish do bardzo szerokiego.

| Parametr | Wymóg |
|---|---|
| Orientacja | **pozioma**, nigdy pionowa |
| Szerokość | min. 1600 px, docelowo 2400 px+ (skrypt odrzuca poniżej 1000 px) |
| Kompozycja | temat **wyśrodkowany poziomo** — boki zostaną obcięte na 21:9 |
| Dolne 15 % kadru | **bez istotnych detali** — tam wchodzi gradient z podpisem autora |
| Górne 10 % | bez istotnych detali — obcinane przy 21:9 |

**Czego unikać niezależnie od miejsca:** rozpoznawalnych twarzy na pierwszym
planie (przy użyciu komercyjnym to osobny problem zgód), widocznych logotypów
marek, zdjęć zrobionych telefonem pod światło, oraz kadrów gdzie temat dotyka
krawędzi.

## Licencje

Bierzemy **wyłącznie**: CC0, domena publiczna, CC BY, CC BY-SA (dowolna wersja).

Odrzucamy: **CC BY-NC** (zakaz komercyjnego — a my zarabiamy na afiliacji),
**CC BY-ND** (zakaz modyfikacji — a my kadrujemy), „fair use", „tylko do użytku
redakcyjnego" oraz wszystko bez czytelnej informacji o licencji.

> **Uwaga o nowoczesnej architekturze.** Złoty Most (2018) i Most Smoczy (2013)
> to współczesne dzieła architektoniczne, więc teoretycznie wchodzi w grę kwestia
> wolności panoramy. Commons stosuje własną weryfikację per kraj i usuwa pliki,
> które jej nie przechodzą — pliki żyjące tam od dłuższego czasu zwykle są już
> sprawdzone. Mimo to warto rzucić okiem na stronę pliku, czy nie ma otwartej
> dyskusji o usunięciu.

---

## Lista miejsc

### 1. Złoty Most / Ba Na Hills — `golden-bridge`

**Kadr docelowy:** ujęcie z boku pokazujące **obie kamienne dłonie i pełny łuk
złotej kładki**, z mgłą lub chmurami pod mostem i górami w tle.

- **Szukaj:** `Cầu Vàng`, `Golden Bridge Ba Na Hills`, `Golden Bridge Vietnam`
- **Unikaj:** zdjęć z pokładu mostu patrzących wzdłuż (nie widać kształtu),
  kadrów gdzie tłum wypełnia most, ciężkiej mgły zasłaniającej dłonie
- **To zdjęcie jest hero na stronie głównej** — daj mu najwięcej uwagi

### 2. Góry Marmurowe — `marble-mountains`

**Kadr docelowy:** wnętrze jaskini **Huyền Không** ze snopem światła padającym
z otworu w stropie na ołtarz. To jest ikoniczny obraz tego miejsca.

- **Szukaj:** `Ngũ Hành Sơn`, `Huyen Khong Cave`, `Marble Mountains Da Nang`
- **Alternatywa:** widok z zewnątrz na Thủy Sơn z pagodą na szczycie
- **Unikaj:** ciemnych, niedoświetlonych wnętrz bez widocznego snopu światła —
  bez niego zdjęcie nic nie mówi

### 3. Plaża Mỹ Khê — `my-khe-beach`

**Kadr docelowy:** szeroki łuk plaży o wschodzie słońca, z półwyspem Sơn Trà
widocznym na horyzoncie po lewej.

- **Szukaj:** `Bãi biển Mỹ Khê`, `My Khe Beach Da Nang`
- **Unikaj:** zbliżeń piasku, kadrów z szarym niebem, zdjęć z leżakami i
  parasolami wypełniającymi pierwszy plan

### 4. Most Smoczy — `dragon-bridge`

**Kadr docelowy:** **noc**, most podświetlony, pełne rozpiętość smoka widoczna
z brzegu rzeki Hàn, najlepiej z odbiciem w wodzie.

- **Szukaj:** `Cầu Rồng`, `Dragon Bridge Da Nang night`
- **Ideał (rzadki na wolnych licencjach):** moment ziania ogniem
- **Unikaj:** zdjęć dziennych — w dzień most jest szary i nieciekawy

### 5. Sơn Trà / Pani Budda — `son-tra`

**Kadr docelowy:** biała 67-metrowa statua na tle nieba, ujęta tak, żeby widać
było **skalę** — np. z dziedzińca pagody z ludźmi lub budynkami dla porównania.

- **Szukaj:** `Chùa Linh Ứng Bãi Bụt`, `Linh Ung Pagoda Son Tra`,
  `Lady Buddha Da Nang`
- **Alternatywa:** widok na wybrzeże z drogi na półwyspie
- **Unikaj:** kadrów gdzie głowa statuy jest obcięta — przy 21:9 zniknie jeszcze
  więcej

### 6. Hội An — `hoi-an`

**Kadr docelowy:** **wieczór**, zapalone jedwabne lampiony, najlepiej odbite w
rzece Thu Bồn, albo uliczka ze sznurami lampionów nad głową.

- **Szukaj:** `Hội An lanterns`, `Hoi An Ancient Town night`, `Chùa Cầu Hội An`
- **Alternatywa:** Japoński Most Kryty (Chùa Cầu) o zmierzchu
- **Unikaj:** dziennych zdjęć pustych ulic — cała wartość tego miejsca to światło

### 7. Przełęcz Hải Vân — `hai-van-pass`

**Kadr docelowy:** serpentyna drogi wijąca się po zboczu, z wybrzeżem i morzem
w dole, ujęta z wysokiego punktu.

- **Szukaj:** `Đèo Hải Vân`, `Hai Van Pass Vietnam`
- **Alternatywa:** stary bunkier na szczycie z widokiem w tle
- **Unikaj:** kadrów w pełnej chmurze, gdzie nie widać ani drogi, ani morza

### 8. Muzeum Rzeźby Czamskiej — `cham-museum`

**Kadr docelowy:** dobrze oświetlona **rzeźba z piaskowca** (tańcząca apsara,
Śiwa, torsy z Trà Kiệu) na neutralnym tle — to jest ciekawsze niż budynek.

- **Szukaj:** `Bảo tàng Điêu khắc Chăm`, `Museum of Cham Sculpture`,
  `Cham sculpture Da Nang`
- **Alternatywa:** fasada francuskiego budynku kolonialnego z 1915 r.
- **Unikaj:** zdjęć rzeźb za szybą z odbiciami i flarą od lampy błyskowej

### 9. Targ Hàn — `han-market`

**Kadr docelowy:** wnętrze hali targowej, kolorowe stoiska z owocami lub
tkaninami, z ludźmi w kadrze (ale nie z twarzami na pierwszym planie).

- **Szukaj:** `Chợ Hàn`, `Han Market Da Nang`
- **Alternatywa:** fasada budynku targu od strony ulicy
- **Unikaj:** pustych alejek poza godzinami handlu — targ bez ruchu wygląda
  martwo

---

## Jak wgrać znalezione zdjęcia

**Wariant A — automatyczny, zalecany.** Jeśli masz już wybrane konkretne pliki na
Commons, wklej ich nazwy do mapy `FILES` na górze `scripts/fetch-photos.mjs`:

```js
const FILES = {
  'golden-bridge': 'File:Golden Bridge Ba Na Hills.jpg',
  'my-khe-beach': 'File:My Khe Beach Da Nang.jpg',
  // ...
};
```

Potem `npm run fetch-photos` z sieci bez blokad. Skrypt pobierze dokładnie te
pliki i **odczyta autora oraz licencję prosto z API Commons** — nic nie
przepisujesz ręcznie, więc atrybucja nie może się rozjechać z tym, czego licencja
wymaga. Pola zostawione puste wracają do wyszukiwania po frazach.

Jeśli podany plik ma licencję spoza dozwolonych (np. CC BY-NC), skrypt zgłosi
błąd zamiast go po cichu pominąć — świadomy wybór wymaga świadomej odmowy.

### Kadrowanie zdjęć pionowych

Zdjęcie pionowe przycięte do 16:10 pokaże poziomy pasek ze **środka** kadru —
przy wysokim posągu oznacza to szatę bez głowy. Ustaw punkt ostrości w mapie
`FOCUS` w tym samym pliku:

```js
const FOCUS = {
  'son-tra': '50% 30%',   // trzymaj górną część kadru, tam jest głowa
  'hoi-an': '50% 60%',    // trzymaj łódkę z lampionami, nie czarne niebo
};
```

Pierwsza wartość to oś pozioma, druga pionowa; `50% 50%` to środek (domyślne).
Mniejszy drugi procent = kadr trzyma się góry zdjęcia.

`FOCUS` jest w skrypcie, a nie w JSON-ie, żeby przetrwał regenerację manifestu.

**Wariant B — ręczny.** Wrzuć pliki do `public/photos/` nazwane identyfikatorem
miejsca (`golden-bridge.jpg`, `marble-mountains.jpg` itd.), a następnie uzupełnij
`src/data/photos.generated.json`:

```json
{
  "generatedAt": "2026-08-01T00:00:00.000Z",
  "photos": {
    "golden-bridge": {
      "file": "photos/golden-bridge.jpg",
      "author": "Imię Nazwisko",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:...",
      "width": 2400,
      "height": 1350
    }
  }
}
```

Aplikacja od razu pokaże zdjęcie z podpisem autora i licencji zamiast ilustracji.
Miejsca bez wpisu zachowują grafikę wektorową — można migrować po jednym.

> Pliki zdjęć są w `.gitignore`, ale **manifest jest commitowany** — to on jest
> dokumentacją tego, na jakiej licencji użyliśmy czyjego zdjęcia.

## Gdzie szukać poza Wikimedia Commons

| Źródło | Licencja | Uwaga |
|---|---|---|
| **Wikimedia Commons** | CC0 / CC BY / CC BY-SA | Domyślne. Atrybucja wymagana, obsłużona automatycznie |
| **Unsplash** | własna licencja Unsplash | Komercyjnie tak, atrybucja niewymagana. Ale licencja jest jednostronnie zmienialna przez Unsplash — CC jest trwalsze |
| **Pexels** | własna licencja Pexels | Jak wyżej |
| **Flickr** | filtruj po CC BY / CC BY-SA | Dużo dobrych zdjęć z Wietnamu; **koniecznie odfiltruj NC i ND** |
| **Openverse** | agreguje CC z wielu źródeł | Dobry metawyszukiwarka, sprawdź licencję u źródła |

Przy Unsplash i Pexels i tak wypełnij `author` i `sourceUrl` w manifeście —
atrybucja nie jest wymagana, ale jest uczciwa i nic nie kosztuje.
