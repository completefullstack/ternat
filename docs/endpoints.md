# Végpontok

## teams

| Végpont | Metódus | Auth | CRUD | Leírás |
| - | - | - | - | - |
| /books | GET | igen | read | csapatok lekérése |
| /books | POST | igen | create | Új csapat felévtele |
| /books/:id | PUT | igen | update | csapat frissítése |
| /books/:id | DELETE | igen | delete | csapat törlése |


### Csapatok lekérdezése

* /api/teams GET

### Új csapat felvétele

* /api/teams POST

```json
{
	"name": "Chelsea",
	"city": "London",
	"league": "Premier League",
	
}
```

### Csapat frissítése

* /api/teams/4 PUT

```json
{
	"name": "Chelsea",
	"city": "London",
	"league": "Premier League",
}
```

### Csapat törlése

* /api/teams/4 DELETE

## members

| Végpont | Metódus | Auth | CRUD | Leírás |
| - | - | - | - | - |
| /members | GET | igen | read | Ember lekérése |
| /members| POST | igen | create | Új ember felévtele |
| /members/:id | PUT | igen | update | Ember frissítése |
| /members/:id | DELETE | igen | delete | Ember törlése |

### Emberek lekérdezése

* /api/members GET

### Új ember felvétele

* /api/members POST

```json
{
	"teamId": "2",
	"fullName": "Nejmar",
	"position": "Csatar",
}
```

### Ember frissítése

* /api/members/4 PUT

```json
{
	"teamId": "2",
	"fullName": "Nejmar",
	"position": "Csatar",
}
```

### Ember törlése

* /api/members/4 DELETE