// /Js/firebase-data.js
// =====================================
// SOLO DATOS: FIREBASE + FIRESTORE
// =====================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Config de tu proyecto
const firebaseConfig = {
  apiKey: "AZtaSyDsT-ua3l4JGVg-WW6VehqTQpAf_gpIjHY",
  authDomain: "web-radiadores-amg.firebaseapp.com",
  projectId: "web-radiadores-amg",
  storageBucket: "web-radiadores-amg.appspot.com",
  messagingSenderId: "910163004868",
  appId: "1:910163004868:web:68f354ed28c63bbfc16891"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Nombres EXACTOS de las colecciones
const collectionsToLoad = [
  "Radiadores Amg",
  "Kit de distribucion Amg",
  "Repuestos Amg"
];

function getTipoFromCollectionName(colName) {
  if (colName === "Kit de distribucion Amg") return "kit";
  if (colName === "Radiadores Amg") return "radiador";
  if (colName === "Repuestos Amg") return "repuesto";
  return "otro";
}

async function loadAllProducts() {
  try {
    console.log("🔄 Cargando productos desde Firebase...");
    const products = [];

    for (const colName of collectionsToLoad) {
      const tipo = getTipoFromCollectionName(colName);

      console.log("Leyendo colección:", colName);
      const snap = await getDocs(collection(db, colName));
      console.log(`Documentos en ${colName}:`, snap.size);

      snap.forEach((docSnap) => {
        const data = docSnap.data();

        const prod = {
          id: data.id ?? docSnap.id,
          nombre: data.nombre ?? "",
          codigo: String(data.codigo ?? ""),
          precio: (data.precio != null)
            ? data.precio
            : (data.precio_contado != null ? data.precio_contado : null),
          img: data.img ?? "",
          tipo
        };

        products.push(prod);
      });
    }

    console.log("TOTAL PRODUCTOS CARGADOS:", products.length);

    // Ordenar por nombre
    products.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

    // Pasarle todo al carrito
    if (window.initCarrito) {
      window.initCarrito(products);
    } else {
      console.warn("⚠️ window.initCarrito no está definido");
    }

  } catch (err) {
    console.error("❌ Error al cargar productos desde Firebase:", err);
    // si querés, acá podrías mostrar un mensaje en la página también
  }
}

// Ejecutar carga al importar el módulo
loadAllProducts();
