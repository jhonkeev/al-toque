/* Conexión con Firestore (Firebase). Ofrece a app.js la misma forma de trabajo:
   db.collection(nombre).doc(id).set / update / delete / get, y collection.onSnapshot. */
import { initializeApp } from './lib/firebase-app.js';
import { initializeFirestore, collection, doc, setDoc, updateDoc, deleteDoc, getDoc, onSnapshot }
  from './lib/firebase-firestore.js';

const listo = window.__nubeListo || (() => {});
try {
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.projectId) listo(null);
  else {
    const fs = initializeFirestore(initializeApp(cfg), { ignoreUndefinedProperties: true });
    listo({
      collection: nombre => ({
        doc: id => {
          const ref = doc(fs, nombre, id);
          return {
            set: datos => setDoc(ref, datos),
            update: datos => updateDoc(ref, datos),
            delete: () => deleteDoc(ref),
            get: async () => { const s = await getDoc(ref); return { exists: s.exists(), data: () => s.data() }; }
          };
        },
        onSnapshot: (ok, error) => onSnapshot(collection(fs, nombre), { includeMetadataChanges: true },
          s => ok({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })), metadata: { fromCache: s.metadata.fromCache } }),
          error)
      })
    });
  }
} catch (e) { console.error('Firebase no pudo iniciar', e); listo(null); }
