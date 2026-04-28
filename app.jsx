// AUTHOR : TSAFACK STELA
import { useState, useEffect } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "React",
    agreeToTerms: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const isNameValid = formData.name.trim() !== "";
  const isEmailValid = formData.email.includes("@");
  const isFormValid = isNameValid && isEmailValid && formData.agreeToTerms;

  useEffect(() => {
    document.title = formData.name
      ? `Inscription : ${formData.name}`
      : "Course Registration";
  }, [formData.name]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h1>Course Registration</h1>

      {isSubmitted ? (
        <div style={{ color: "green" }}>
          {" "}
          Inscription réussie pour {formData.name} !
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Nom :</label>
            <input name="name" value={formData.name} onChange={handleChange} />
            {!isNameValid && (
              <p style={{ color: "red" }}>Le nom est requis</p>
            )}
          </div>

          <div>
            <label>Email :</label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            {!isEmailValid && (
              <p style={{ color: "red" }}>
                Email invalide (@ requis) 
              </p>
            )}
          </div>

          <div>
            <label>Cours :</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="React">React</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Node.js">Node.js</option>
            </select>
          </div>

          <div>
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
            />
            <label> J'accepte les conditions </label>
            {!formData.agreeToTerms && (
              <p style={{ color: "red" }}>Vous devez accepter</p>
            )}
          </div>

          <p>
            <i>
              {formData.name || "..."} is registering for {formData.course}{" "}
              Course
            </i>
          </p>

          <button type="submit" disabled={!isFormValid || isLoading}>
            {isLoading ? "Envoi..." : "S'inscrire"}
          </button>
        </form>
      )}
    </div>
  );
}

export default App;
// ANALYSE CRITIQUE
// . Pourquoi utilise-t-on un state objet pour les formulaires ?

// L'utilisation d'un state objet (comme formData) est privilégiée pour plusieurs raisons:  

    // Organisation et clarté : Au lieu de créer quatre ou cinq variables useState différentes, toutes les données liées au même formulaire sont regroupées dans un seul "dossier" structuré.  

    // Maintenance facilitée : Cela permet d'utiliser une seule fonction de gestion des changements (handleChange) pour mettre à jour tous les champs du formulaire en même temps, ce qui réduit la répétition de code.  

    // Évolutivité : Si vous décidez d'ajouter un nouveau champ plus tard (comme une image de profil), il suffit d'ajouter une clé à l'objet sans avoir à créer un nouveau Hook useState complet.  

// 2. Quelle est la différence entre un input contrôlé et non contrôlé ?

// La différence réside dans la source de la "vérité" concernant la valeur affichée:  

    // Input contrôlé : C'est React qui dirige l'input. La valeur affichée provient directement du state (via l'attribut value) et toute modification doit passer par une fonction setState (via onChange). React a le contrôle total sur ce que l'utilisateur tape à chaque instant.  

    // Input non contrôlé : C'est le navigateur (le DOM) qui garde la valeur en mémoire, comme dans un formulaire HTML traditionnel. On ne récupère la valeur qu'au moment de la soumission, souvent à l'aide d'une "référence" (ref).  

// 3. Pourquoi la validation en temps réel améliore l'expérience utilisateur (UX) ?
// 
// La validation en temps réel est un pilier de l'UX moderne:  

    // Feedback immédiat : L'utilisateur n'a pas besoin d'attendre de cliquer sur le bouton "Submit" pour savoir qu'il a fait une erreur (comme oublier le "@" dans l'email).  

    // Réduction de la frustration : En affichant des messages d'erreur clairs (en rouge par exemple) dès la saisie, l'utilisateur est guidé pas à pas, ce qui évite les allers-retours inutiles entre le remplissage et la correction.  

    // Sécurité et guidage : En désactivant le bouton de soumission tant que les critères ne sont pas remplis, on empêche l'envoi de données incorrectes, ce qui rend l'interface plus robuste et intuitive.

// import React from "react";
// import { useState } from "react";

// function counter() {
//   const [count, setCount] = useState(0);
//   const handleIncrement = () => {
//     // UPDATE STATE
//     setCount(count + 6);
//   };
//   return (
//     <>
//       <div style={{ padding: "20px", fontFamily: "Arial , sans serif" }}>
//         <h1>Counter APP</h1>
//         <P>Current count : {count} </P>
//         <button
//           onClick={handleIncrement}
//           style={{ padding: "10px 20px", fontSize: "16px" }}
//         >
//           Increment
//         </button>
//       </div>
//     </>
//   );
// }
// // Don't  mutate state directly

// function App() {
//   const[user, setUser] = useState({ name: "Tsafack", age: "20" });
// setUser((user.age = 21));
// // Use Spread operator
// const celebrateBirhtday = () => {
//   setUser({ ...user, age: user.age + 1 });
//   return (
//     <>
//       <div>
//         <counter />
//         <button onClick={celebarteBirhtday}>celebrateBirhtday</button>
//       </div>
//     </>
//   );
// }
// };
// function ThemeApp() {
//   const [isDarkMode,setIsDarkMode] = useState(false)
//  const toggleTheme = () =>{
//   setIsDarkMode(!isDarkMode);
//  }

//   const AppStyle = {
//     backgroundColor : isDarkMode? "#333";
//     color : isDarkMode ? "#fff",
//     minHeight : "100vh",
//     padding :
//   }
// };

// export default App;

// import data from "./composants/data";
// import movies from "./composants/movieCard";
// function App() {
//   const genreCible = "Sci-Fi";

//   const filteredMovies = movies.filter((movie) => movie.genre === genreCible);

//   const sortedMovies = [...filteredMovies].sort((a, b) => b.year - a.year);

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h1>Cinema Explorer</h1>
//       <h2>Films du genre : {genreCible}</h2>

//       {sortedMovies.length === 0 ? (
//         <p>Aucun film trouvé dans cette catégorie.</p>
//       ) : (
//         <div className="movie-list">
//           {sortedMovies.map((movie) => (
//             <MovieCard key={movie.id} movie={movie} />
//           ))}
//         </div>
//       )}

//       <hr />
//       <Analysis />
//     </div>
//   );
// }
// /* --- ANALYSE CRITIQUE --- */

// // 1. Pourquoi utilise-t-on .map() au lieu de répéter le code ?
// // Réponse : .map() permet de transformer automatiquement une liste de données (un tableau)
// // en éléments visuels. C'est plus efficace car si on a 100 films, on n'écrit le code
// // qu'une seule fois. Cela rend l'application dynamique et facile à mettre à jour.

// // 2. Pourquoi la "key" est-elle importante en React ?
// // Réponse : La "key" est un identifiant unique qui aide React à reconnaître chaque
// // élément de la liste. Cela permet à React de savoir exactement quel élément modifier
// // ou supprimer sans avoir à recharger toute la page, ce qui améliore les performances.

// // 3. Pourquoi filtrer les données avant de les afficher ?
// // Réponse : Filtrer avant l'affichage permet de ne montrer que les informations
// // pertinentes à l'utilisateur (par exemple, seulement les films d'Action).
// // Cela évite aussi de charger inutilement des éléments dans le navigateur,
// // rendant l'application plus rapide et plus propre.

// // import Header from "./Header";
// // import CourseCard from "./CourseCard";

// // function App() {
// //   const course1 = {
// //     title: "React Basics",
// //     instructor: "John Doe",
// //     duration: "10h",
// //     isEnrolled: true,
// //     level: "Beginner",
// //   };

// //   const course2 = {
// //     title: "Advanced JavaScript",
// //     instructor: "Jane Smith",
// //     duration: "15h",
// //     isEnrolled: false,
// //     level: "Advanced",
// //   };

// //   const course3 = {
// //     title: "UI/UX Design",
// //     instructor: "Alex Wilson",
// //     duration: "8h",
// //     isEnrolled: true,
// //     level: "Intermediate",
// //   };

// //   return (
// //     <div>
// //       <Header />
// //       <div className="course-list">
// //         <CourseCard course={course1} />
// //         <CourseCard course={course2} />
// //         <CourseCard course={course3} />
// //       </div>
// //     </div>
// //   );
// // }
// /* 1. Pourquoi les props rendent les composants dynamiques ?
//   Les props permettent de passer des données différentes à un même composant[cite: 14].
//   Cela permet d'utiliser le même "moule" pour afficher plusieurs cours avec des
//   informations variées sans réécrire le code[cite: 7, 17].

//   2. Quelle est la différence entre props et state ?
//   Les props sont des données envoyées par le parent que l'enfant ne peut pas changer (lecture seule)[cite: 6].
//   Le state est une donnée interne au composant qui peut être modifiée par le composant lui-même[cite: 54].

//   3. Pourquoi utiliser le destructuring dans React ?
//   Le destructuring permet d'extraire les données des props plus rapidement et proprement[cite: 15].
//   Cela rend le code plus court et plus facile à lire pour les autres développeurs[cite: 55].
// */
// // export default App;
// // import userCard from "./composants/userCard";
// // function App() {
// //   const academyName = "LocalHostAcademy";
// //  const sessionType = "React Fundations";
// // rule 1 : One root element
// // Action : Wrap the content in a single root element (e.g. , a div)
// // try to return two divs without wrapping them in a parent div , and see
// //     return(
// //     <>
// //       <div>
// //         <h1>Local host academy js course</h1>
// //         ,,
// //         <userCard

// //           name="Tsfack stela"
// //           email="tsafackstela@example.com"
// //           status="Active"
// //           role="teacher"
// //           avatar="https://randomuser.me/api/portraits/men/44.jpg"
// //         />
// //       </div>
// //     </>
// //   );
// // }
// // export default App;

// // export default App;
// // import navBar from "./compenents/navBar";
// // import userCard from "./composants/userCard";
// // function App () {
// //   return
// //   <>
// //   <div>
// //     <h1>Bonjour</h1>
// //     <userCard/>
// //   </div>
// //   </>
// // }
// // export default App ;
// // REPONSES AUX QUESTIONS
// // 1- On utilise des composants en react pour creer des morceaux d'interface reutilisable
// //  cela permet de  reer une application comme un assemblage de blocs independants
// // cela permet d'eviyer de repeter le meme code plusieurs fois pour des elements similaires
// //2-HTML est un langage de balisage classqiue et fixe tandis que JSX est dynamique et permet
// // d'ecrire du javascript directement dans le code qui ressemble à du HTML
// // 3-On separe les fichioers pour avoir une meilleure organisation et une structure plus propre
// // cela permet de bien separer la logique de l'affichage
// // cela rend le code plus facile à lire et à maintenir
