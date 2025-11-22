# NoteSync API

A simple and clean Note-Taking REST API built using **ASP.NET Core (.NET 10)** with a lightweight frontend UI using HTML, CSS, and JavaScript.

## Features
- Create, Read, Update, Delete (CRUD) notes  
- SQL Server database using **Entity Framework Core**  
- Interactive API testing via **Swagger UI**  
- Minimal, responsive Notes UI  
- CORS-enabled for browser access  

## Tech Stack

### Backend
- ASP.NET Core (.NET 10)
- Entity Framework Core (SQL Server)
- Swashbuckle (Swagger)
### Frontend
- HTML + CSS + JavaScript (Vanilla)
### Database
- SQL Server  
- EF Core Migrations


## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/NoteSync-API.git
```
### 2. Restore backend dependencies
```bash
cd Notes.API
dotnet restore
```
### 3. Update SQL Server connection string
In `appsettings.json`, set:
```
"Server=(local)\SQLEXPRESS;Database=NotesDb;Trusted_Connection=true;"
```
### 4. Run EF Core migrations
```bash
dotnet ef database update
```
### 5. Start the API
```bash
dotnet run
```
Runs at:
```
http://localhost:5179
http://localhost:5179/swagger
```
### 6. Run the Frontend
Open:
```
NotesUI/index.html
```
Or use Live Server.

## API Endpoints
| Method | Endpoint             | Description        |
|--------|----------------------|--------------------|
| GET    | /api/notes           | Fetch all notes    |
| POST   | /api/notes           | Create a note      |
| GET    | /api/notes/{id}      | Get note by ID     |
| PUT    | /api/notes/{id}      | Update a note      |
| DELETE | /api/notes/{id}      | Delete a note      |

## Note Model
```json
{
  "id": "GUID",
  "title": "string",
  "description": "string",
  "isVisible": true
}
```

## Summary
This project is a clean and modern full-stack CRUD Notes app using .NET 10, EF Core, SQL Server, and vanilla JS frontend — perfectly suited for learning API development or using as a starter template.


## License
MIT License
