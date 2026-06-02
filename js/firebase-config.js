import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, serverTimestamp, doc, setDoc, updateDoc, arrayUnion, getDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ⚠️ Replace these with your actual Firebase Project settings
const firebaseConfig = {
  apiKey: "AIzaSyA16BqCW08PkaB094xVrhgwBF0CdEchVYE",
  authDomain: "berri-9f293.firebaseapp.com",
  projectId: "berri-9f293",
  storageBucket: "berri-9f293.firebasestorage.app",
  messagingSenderId: "438715446771",
  appId: "1:438715446771:web:40a29e5554637c8dd34e86"
};

let app, db;
const isMock = firebaseConfig.apiKey === "YOUR_API_KEY";

if (!isMock) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

// -------------------------------------------------------------
// MOCK FALLBACK (so the site works immediately without config)
// -------------------------------------------------------------
class MockFirestore {
  async addDoc(collectionName, data) {
    const items = JSON.parse(localStorage.getItem(collectionName) || "[]");
    const doc = { id: Date.now().toString(), ...data };
    if (data.createdAt === 'serverTimestamp') {
      doc.createdAt = new Date();
    }
    items.push(doc);
    localStorage.setItem(collectionName, JSON.stringify(items));
    return { id: doc.id };
  }
  
  async getDocs(collectionName) {
    const items = JSON.parse(localStorage.getItem(collectionName) || "[]");
    // Sort by createdAt desc if possible
    items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return {
      docs: items.map(item => ({
        id: item.id,
        data: () => item
      }))
    };
  }

  async updateDoc(collectionName, id, data) {
    const items = JSON.parse(localStorage.getItem(collectionName) || "[]");
    const index = items.findIndex(item => item.id === id);
    if (index > -1) {
      items[index] = { ...items[index], ...data };
      localStorage.setItem(collectionName, JSON.stringify(items));
    }
  }

  async deleteDoc(collectionName, id) {
    const items = JSON.parse(localStorage.getItem(collectionName) || "[]");
    const filtered = items.filter(item => item.id !== id);
    localStorage.setItem(collectionName, JSON.stringify(filtered));
  }
}

const mockDb = new MockFirestore();

// Wrappers that seamlessly switch between real Firebase and Mock LocalStorage
export const addDocument = async (colName, data) => {
  if (isMock) {
    if(data.createdAt) data.createdAt = 'serverTimestamp';
    return mockDb.addDoc(colName, data);
  } else {
    if(data.createdAt) data.createdAt = serverTimestamp();
    return addDoc(collection(db, colName), data);
  }
};

export const getDocuments = async (colName) => {
  if (isMock) {
    return mockDb.getDocs(colName);
  } else {
    // If real Firebase, fetch ordered by createdAt
    const q = query(collection(db, colName), orderBy("createdAt", "desc"));
    return getDocs(q);
  }
};

export const updateDocument = async (colName, id, data) => {
  if (isMock) {
    return mockDb.updateDoc(colName, id, data);
  } else {
    return updateDoc(doc(db, colName, id), data);
  }
};

export const deleteDocument = async (colName, id) => {
  if (isMock) {
    return mockDb.deleteDoc(colName, id);
  } else {
    return deleteDoc(doc(db, colName, id));
  }
};

// Single document subscriber management to optimize Firestore reads/writes
export const addSubscriber = async (email) => {
  if (isMock) {
    const list = JSON.parse(localStorage.getItem("subscribers_list") || "[]");
    if (!list.includes(email)) {
      list.push(email);
      localStorage.setItem("subscribers_list", JSON.stringify(list));
    }
    return { id: "list" };
  } else {
    const docRef = doc(db, "subscribers", "list");
    try {
      await updateDoc(docRef, {
        emails: arrayUnion(email),
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      // Document probably doesn't exist yet, create it
      await setDoc(docRef, {
        emails: [email],
        updatedAt: serverTimestamp()
      });
    }
  }
};

export const getSubscribers = async () => {
  if (isMock) {
    return JSON.parse(localStorage.getItem("subscribers_list") || "[]");
  } else {
    const docRef = doc(db, "subscribers", "list");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data().emails || [];
    } else {
      return [];
    }
  }
};

export const getFirebaseDB = () => db;
