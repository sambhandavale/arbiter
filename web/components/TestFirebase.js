// Logic implementation for firebase connectivity
"use client";

import { db } from "@/lib/firebase";
import { addDoc, collection } from "firebase/firestore";

export default function TestFirebase() {
  const test = async () => {
    try {
      await addDoc(collection(db, "test"), {
        message: "Firebase connected successfully",
        time: new Date(),
      });
      alert("Firebase connected 🎉");
    } catch (err) {
      console.error(err);
      alert("Firebase error, check console");
    }

    try{
        // This one line will create the entire "Users -> Commitments" structure instantly
        await addDoc(collection(db, "users", "FAKE_USER_ID", "commitments"), {
        supplier: "Test Supplier",
        testRun: true
        });
        alert("Fake User added!")
    }
    catch(error){
        console.error(error);
        alert("Something went wrong, check console");
    }
  };

  return <button onClick={test}>Test Firebase</button>;
}
