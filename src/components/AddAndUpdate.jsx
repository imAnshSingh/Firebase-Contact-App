import { Field, Form, Formik } from "formik";
import Model from "./Model";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../config/firebase";


const AddAndUpdate = ({isOpen, onClose}) => {


const addContacts = async (contact) =>{
    try {
        const contactsRef = collection(db, "contacts");
        await addDoc(contactsRef, contact);
    } catch (error) {
        console.log(error);
    }
}


  return (
    <div>
        <Model isOpen={isOpen} onClose={onClose}>
            <Formik
            initialValues={{
                name : "",
                email : ""
            }}
            onSubmit={(values) =>{
                console.log(values);
                addContacts(values);
            }}
            >
                <Form className="flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="name">Name</label>
                        <Field name="name" className="border h-10"/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="email">Email</label>
                        <Field name="email" className="border h-10"/>
                    </div>
                    <button className="bg-orange-400 border px-3 py-1.5 self-end">Add Contact</button>
                </Form>
            </Formik>
        </Model>
    </div>
  )
}

export default AddAndUpdate;