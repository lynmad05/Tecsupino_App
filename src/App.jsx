import InstituteCard from "./components/InstituteCard";

function App() {

  const institutes = [
    {
      name: "Tecsup",
      description: "Tecsup es una organización educativa privada sin fines de lucro, dedicada a formar y capacitar profesionales.",
      image: "https://www1.tecsup.edu.pe/sites/default/files/branches/image_mini/lima_0.png"
    },
    {
      name: "IDAT",
      description: "Instituto Idat con más de 35 años activando el potencial de los jóvenes. Entra y conoce nuestras carreras profesionales.",
      image: "https://cursostotales.com.pe/wp-content/uploads/2022/01/IDAT.jpg"
    },
    {
      name: "Certus",
      description: "Carreras con futuro laboral! Encuentra las carreras técnicas, certificaciones y diplomas que Certus tiene para ti.",
      image: "https://www.certus.edu.pe/wp-content/uploads/2019/01/SJL_400.png"
    }
  ];
  return (
    <>
      <section className="py-4">
        <div className="container">
          <h1>Tecsupino App - Ailyn Medina</h1>
          <br />
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {institutes.map((institute, index) => (
              <InstituteCard
                key={index}
                name={institute.name}
                description={institute.description}
                image={institute.image}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
