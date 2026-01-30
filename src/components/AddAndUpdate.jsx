import { ErrorMessage, Field, Form, Formik } from "formik";
import Model from "./Model";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { toast } from "react-toastify";
import * as Yup from "yup";

const contactSchemaValidation = Yup.object().shape({
    name : Yup.string().required("Name is required!"),
    email : Yup.string().email("Invalid email").required("Email is required!"),
}) 

const AddAndUpdate = ({isOpen, onClose, isUpdate, contact}) => {
const addContacts = async (contact) =>{
    try {
        const contactsRef = collection(db, "contacts");
        await addDoc(contactsRef, contact);
        onClose();
        toast.success("Contact added successfully!");
    } catch (error) {
        console.log(error);
    }
}
const updateContacts = async (contact, id) =>{
    try {
        const contactsRef = doc(db, "contacts", id);
        await updateDoc(contactsRef, contact);
        onClose();
        toast.success("Contact updated successfully!");
    } catch (error) {
        console.log(error);
    }
}


  return (
    <div>
        <Model isOpen={isOpen} onClose={onClose}>
            <Formik
            validationSchema={contactSchemaValidation}
            initialValues={
                isUpdate ? 
                  {
                name : contact.name,
                email : contact.email
            }:
                {
                name : "",
                email : ""
            }}
            onSubmit={(values) =>{
                console.log(values);
                isUpdate ? updateContacts(values, contact.id)
                : addContacts(values);
            }}
            >
                <Form className="flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="name">Name</label>
                        <Field name="name" className="border h-10"/>
                        <div className="text-red-500 text-xs">
                            <ErrorMessage name="name"/>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="email">Email</label>
                        <Field name="email" className="border h-10"/>
                        <div className="text-red-500 text-xs">
                            <ErrorMessage name="email"/>
                        </div>
                    </div>
                    <button className="bg-orange-400 border px-3 py-1.5 self-end">{isUpdate ? "Update" : "Add"} Contact</button>
                </Form>
            </Formik>
        </Model>
    </div>
  )
}

export default AddAndUpdate;