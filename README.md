# sipere expressapi template

Express based REST API template.

Website:

* [https://sipere.github.io/sipere/](https://sipere.github.io/sipere/)

## Install dependencies

```cmd
npm install
npm run dev
```

See the docs directory for details.


Feladat 152
Sportcsapat nyilvántartáshoz kell a backendet készítenie.

Két végpontot kell készítenie:

teams
members
Mezők a végpontokhoz:

teams
Mező	Típus	Leírás
id	integer	Egyedi azonosító.
name	string	Csapat neve.
city	string	Csapat városa.
league	string	Bajnokság neve.
members
Mező	Típus	Leírás
id	integer	Egyedi azonosító.
teamId	integer	Csapat azonosítója.
fullName	string	Játékos teljes neve.
position	string	Poszt. (csatár, kapus)
Készítse el a következő komponenseket:

belépési pont
routing
kontroller
adatbázis-elérés
modell
beállítások
migrációs fájlok
seeder fájlok
teszt fájlok
Megkötések:

A végpontnév többesszámban szerepeljen.
A végpontok 8000-s porton lehessen elérni.
Mindkét végponton valósítsa meg az összes CRUD műveletet.
Minden végpont csak azonosítás után legyen elérhető.
Legyen lehetőség migrációval létrehozni a táblákat az adatbázisban.
Legyenek seeder adatok.
Írjon dokumentációt, amiben leírja hogyan kell beüzemelni a szervert.
Írjon dokumentációt, milyen végpontok érhetők el, milyen adatokat tárolunk.
A végpontok:

Végpont	Metódus	Auth	CRUD	Leírás
/api/teams	GET	igen	Read	Csoportok olvasása
/api/teams	POST	igen	Create	Új csoport létrehozása
/api/teams/:id	PUT	igen	Update	Csoport frissítése
/api/teams/:id	DELETE	igen	Delete	Csoport törlése
Végpont	Metódus	Auth	CRUD	Leírás
/api/members	GET	igen	Read	Tagok olvasása
/api/members	POST	igen	Create	Új tag létrehozása
/api/members/:id	PUT	igen	Update	Tag adatainak frissítése
/api/members/:id	DELETE	igen	Delete	Tag törlése
Mentés: ternat
