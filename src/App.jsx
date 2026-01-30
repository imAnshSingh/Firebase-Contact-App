import { IoSearch } from "react-icons/io5";
import Navbar from "./components/Navbar";
import { BsFillPlusCircleFill } from "react-icons/bs";
import { useEffect, useState } from "react";
import { collection, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "./config/firebase";
import ContactCard from "./components/ContactCard";
import AddAndUpdate from "./components/addAndUpdate";
import useDisclose from "./components/hooks/useDisclose";
 import { ToastContainer, toast } from 'react-toastify';
import NotFoundContact from "./components/NotFoundContact";

const App = () => {
  const [contacts, setContacts] = useState([]);
  const {isOpen, onClose, onOpen} = useDisclose();

  useEffect(() => {
    const getContact = async () => {
      try {
        const contactsRef = collection(db, "contacts");
        onSnapshot(contactsRef, (snapshot)=>{
           const contactList = snapshot.docs.map((doc) => {
          return {
            id: doc.id,
            ...doc.data(),
          };
        });
        setContacts(contactList);
        return contactList;
        })
      } catch (error) {
        console.log(error);
      }
    };
    getContact();
  }, []);

  const filterContacts = (e) => {
    const value = e.target.value;
    const contactsRef = collection(db, "contacts");
    onSnapshot(contactsRef, (snapshot)=>{
           const contactList = snapshot.docs.map((doc) => {
          return {
            id: doc.id,
            ...doc.data(),
          }
        })
        const filteredContacts = contactList.filter(contact =>
          contact.name.toLowerCase().includes(value.toLowerCase())
        )
        setContacts(filteredContacts);
        return filteredContacts;
  })
}

  return (
    <>
    <div className="max-w-[360px] mx-auto px-4 ">
      <Navbar />
      <div className="flex gap-2">
        <div className="flex relative items-center flex-grow">
          <IoSearch className="absolute text-3xl text-white ml-1" />
          <input 
            onChange={filterContacts}
            type="text"
            placeholder="Search Content"
            className="border bg-transparent border-white text-white rounded-lg h-[40px]  flex-grow pl-9 "
          />
        </div>

        <BsFillPlusCircleFill onClick={onOpen}
          className="text-white text-5xl cursor-pointer 
        "/>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        { contacts.length <= 0 ? <NotFoundContact/> :
          contacts.map((contact)=> (
           <ContactCard key={contact.id} contact={contact}/>
          ))
        }
      </div>
    </div>
    <AddAndUpdate onClose={onClose} isOpen={isOpen}/>
    <ToastContainer position="bottom-center"/>
  </>
  );
};

export default App;
