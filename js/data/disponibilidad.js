let disponibilidad = JSON.parse(localStorage.getItem("disponibilidad")) || [
    {
      profesional: "nutriologo",
      fechas: {
        "2026-02-10": ["09:00", "10:00"],
        "2026-02-11": ["11:00", "12:00"]
      }
    },
    {
      profesional: "entrenador",
      fechas: {
        "2026-02-10": ["16:00", "17:00"]
      }
    }
  ];
  
  localStorage.setItem("disponibilidad", JSON.stringify(disponibilidad));
  