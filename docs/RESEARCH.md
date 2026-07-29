# Da Nang — research niszy i model zarobku

Stan na 29 lipca 2026. Wszystkie liczby mają źródło na końcu sekcji.
Ten dokument jest dla właściciela projektu, nie dla turysty — aplikacja jest po
angielsku, chińsku, koreańsku i rosyjsku, ta analiza po polsku.

---

## 1. Dlaczego Da Nang, a nie Bangkok czy Bali

Da Nang w pierwszych dziesięciu miesiącach 2025 przyjęło **ponad 15,4 mln
odwiedzających**, w tym **ok. 6,3 mln zagranicznych** — wzrost o 25 % rok do
roku. To rynek dużej skali, który wciąż rośnie dwucyfrowo, a nie rynek
dojrzały i podzielony.

Kluczowe: to nie jest ruch rozproszony po wielu narodowościach. Jest silnie
skoncentrowany na **dokładnie tych czterech językach**, które wybraliśmy.

## 2. Struktura rynku — i dlaczego te 4 języki

| Rynek | Wolumen | Dynamika | Co to znaczy dla nas |
|---|---|---|---|
| **Korea Płd.** | ~2,27 mln przyjazdów do Da Nang w I poł. 2025 | **+147 % r/r**; >35 % lotów międzynarodowych | Rynek nr 1. Bez dyskusji. |
| **Chiny** | 3,74 mln do całego Wietnamu (2024), nr 2 | stabilny wzrost | Duży wolumen, słabo obsłużony językowo |
| **Rosja + WNP** | 171 tys. do Da Nang w 2025 (≈ **2× r/r**); 142 tys. w I–IV 2026 | bezpośrednie loty Moskwa–Da Nang wznowione 23.05.2026; Anex Tour łączy Da Nang z 12 miastami Rosji/WNP/Białorusi | Najszybciej rosnący, **najsłabiej obsłużony** |
| Angielski | rynek bazowy (USA 780 tys. do Wietnamu w 2024) + lingua franca | — | Domyślny, konieczny |

Dla kontekstu całego kraju w 2024: Korea 4,57 mln (25 % całości), Chiny
3,74 mln, Tajwan 1,29 mln, USA 780 tys., Japonia 710 tys.

## 3. Nisza — konkretnie

**Znalezisko:** oficjalna miejska aplikacja **Danang Fantasticity** działa w
językach wietnamskim, angielskim, japońskim i koreańskim. **Nie ma wersji
chińskiej ani rosyjskiej.**

Czyli: dwa rynki, z których jeden jest drugim co do wielkości w kraju, a drugi
podwaja się rok do roku i właśnie dostał bezpośrednie loty z Moskwy — nie mają
oficjalnego przewodnika w swoim języku.

Druga warstwa niszy, mocniejsza biznesowo: **nikt nie obsługuje pierwszej
godziny po wylądowaniu**. Blogi opisują atrakcje, OTA sprzedają hotele, ale
turysta stojący w hali przylotów ma trzy pilne problemy w kolejności:

1. nie ma internetu → nie zamówi Graba,
2. nie wie, ile ma kosztować przejazd → da się naciągnąć,
3. nie ma gotówki → nie kupi nic poza lotniskiem.

To jest moment o najwyższej gotowości do zakupu w całej podróży, i jest pusty.
Dlatego rdzeniem v1 jest ekran **„Prilot / 도착 / 刚落地 / Arrival"**, a nie
galeria atrakcji.

Trzecia warstwa, wyłącznie rosyjska i bardzo wartościowa: **karty rosyjskich
banków nie działają w Wietnamie** (Visa/Mastercard odrzucane, Mir nieobsługiwany).
Rosyjski turysta musi przywieźć gotówkę. Żaden anglojęzyczny przewodnik tego nie
mówi, bo dla jego czytelnika to nieistotne. Dla naszego — krytyczne. To buduje
zaufanie mocniej niż jakiekolwiek zdjęcie.

## 4. Na czym zarabiamy — porównanie programów

| Partner | Prowizja | Cookie | Ocena |
|---|---|---|---|
| **12Go Asia** | **do 50 % revenue share** | **30 dni**, last-click | **Priorytet nr 1.** EPC 0,69, CR 3,87 %, approval rate 99,54 % |
| **Saily (NordVPN)** | wg portalu partnerskiego | — | **Priorytet nr 2.** Plany 3,99–17,99 USD, kupowane *przed* wylotem |
| **Agoda** | 4 % → 4,5 % → 5 % progowo, do 7 % przy wynikach | **1 dzień** | **Niski priorytet.** Jednodniowy cookie zabija konwersję |

**Wniosek strategiczny:** 12Go ma 10× wyższą prowizję i 30× dłuższy cookie niż
Agoda. Dlatego architektura aplikacji prowadzi użytkownika do **transportu**, a
nie do hotelu. Agoda jest podpięta w konfiguracji i gotowa, ale świadomie nie
dostaje eksponowanego miejsca w UI — przy jednodniowym cookie płacilibyśmy
uwagą użytkownika za śladowy przychód.

Saily jest drugi, bo eSIM to jedyny produkt kupowany **zanim** turysta wyląduje —
łapiemy go wcześniej niż ktokolwiek inny w lejku.

### Szacunek przychodu (ilustracyjny, nie prognoza)

Przy 10 000 sesji/mies. i konwersji 12Go na poziomie ich własnego benchmarku
3,87 % → ~387 rezerwacji. Marża 12Go na bilecie autobusowym Da Nang–Hoi An jest
rzędu kilku USD, z czego dostajemy do 50 %. Realistycznie: **kilkaset USD/mies.
przy 10 tys. sesji**, skalowane liniowo z ruchem. eSIM dokłada osobny strumień
o wyższej wartości jednostkowej.

## 5. Zweryfikowane dane wykorzystane w aplikacji

Wszystkie ceny w aplikacji mają przypisane źródło i datę weryfikacji
(`src/data/sources.ts`), pokazywane użytkownikowi pod każdą kartą.

- **Lotnisko → Hoi An:** Grab 250–350 tys. ₫, taksówka z licznikiem 380–450 tys. ₫,
  30 km, 30–45 min. Grab drożeje 1,5–2× w deszczu i 17:00–19:00. Naciągacze
  wołają 500–700 tys. ₫.
- **Ba Na Hills / Golden Bridge:** 1 000 000 ₫ dorosły obcokrajowiec (źródła różnią
  się o ±50 tys. ₫), dzieci 1–1,4 m ok. 800 tys. ₫, 07:00–22:00.
- **Marble Mountains:** 40 tys. ₫ wstęp, winda 15 tys./30 tys. ₫, jaskinia Am Phu
  20 tys. ₫, 07:00–17:30.
- **Hoi An Ancient Town:** 120 tys. ₫ (bilet na 5 zabytkowych domów, ważny 24 h).
- **Muzeum Cham:** 60 tys. ₫, 07:30–11:00 i 13:00–17:00, poniedziałki zamknięte.
- **Dragon Bridge:** pokaz ognia pt./sob./niedz. 21:00, ~15 min, bezpłatnie.
- **Da Nang → Hue:** pociąg od 83 tys. ₫ (miejsce siedzące) do 274 tys. ₫ (kuszetka),
  2,5–4 h; autobus 150–300 tys. ₫ tunelem.
- **Telefony alarmowe:** 113 policja, 115 pogotowie, 114 straż. Vinmec Da Nang
  +84 236 3711 111, 24 h.
- **Wizy:** Korea 30 dni bez wizy, Rosja 45 dni bez wizy, Chiny — e-visa przez
  evisa.gov.vn (5–7 dni roboczych, do 90 dni).
- **Saily Wietnam:** 1 GB/7 dni 3,99 $; 3 GB/30 dni 7,99 $; 5 GB/30 dni 10,99 $;
  10 GB/30 dni 17,99 $.

## 6. Co dalej (poza v1)

1. **Podpiąć ID afiliacyjne** — `src/config/affiliates.ts`, jeden plik.
2. **Uruchomić `npm run fetch-photos`** z sieci bez blokad, żeby wgrać realne
   zdjęcia na licencjach CC (patrz README, sekcja o zdjęciach).
3. **Gotowe plany 3/5/7 dni** — najlepiej konwertujący format dla rynku CN/KR,
   bo pakuje transport i nocleg w jedną decyzję.
4. **Agoda dopiero przy własnym ruchu z SEO** — przy jednodniowym cookie ma sens
   tylko na stronach z intencją „gdzie spać dziś w nocy".
5. **Wersja japońska** jako piąty język — Japonia to 710 tys. przyjazdów do
   Wietnamu i Danang Fantasticity już ją obsługuje, więc popyt jest potwierdzony.

---

## Źródła

Ruch turystyczny i rynki źródłowe:
- [Da Nang — statystyki 2025 (Travel And Tour World)](https://www.travelandtourworld.com/news/article/da-nang-emerges-as-a-premier-global-destination-with-unmatched-growth-and-unforgettable-cultural-natural-and-modern-attractions-for-every-traveler/)
- [Korea Płd. a Da Nang — VnExpress](https://e.vnexpress.net/news/travel/da-nang-phu-quoc-gain-popularity-among-korean-travelers-seeking-value-and-convenience-5052472.html)
- [Wietnam najchętniej wybierany przez Koreańczyków w ASEAN — Furama](https://furamavietnam.com/viet-nam-tro-thanh-diem-den-duoc-du-khach-han-quoc-yeu-thich-nhat-trong-asean/)
- [Rosja: bezpośrednie loty Moskwa–Da Nang wznowione](https://e.vnexpress.net/news/travel/flights-connecting-da-nang-moscow-resumed-5077510.html)
- [Da Nang a rynek rosyjski i WNP — VOV](https://english.vov.vn/en/travel/da-nang-to-welcome-72000-tourists-from-russia-cis-countries-post1245383.vov)

Luka językowa:
- [Danang Fantasticity — oficjalny portal miasta](https://danangfantasticity.com/en)
- [Przegląd aplikacji podróżnych do Wietnamu](https://afs.travel/top-apps-for-vietnam-travel/)

Programy partnerskie:
- [12Go — program partnerski](https://agent.12go.asia/)
- [12Go na Travelpayouts (prowizja, cookie, EPC)](https://www.travelpayouts.com/en/offers/12go-affiliate-program)
- [Saily — eSIM Wietnam](https://saily.com/esim-vietnam/)
- [Agoda — warunki programu partnerskiego](https://getlasso.co/affiliate/agoda/)

Ceny i dane praktyczne — pełny rejestr z datami weryfikacji znajduje się
w `src/data/sources.ts` i jest renderowany w interfejsie przy każdej cenie.
