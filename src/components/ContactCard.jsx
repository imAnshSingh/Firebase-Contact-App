import { deleteDoc, doc } from "firebase/firestore";
import { HiOutlineUserCircle } from "react-icons/hi";
import { IoMdTrash } from "react-icons/io";
import { RiEditCircleLine } from "react-icons/ri";
import { db } from "../config/firebase";
import AddAndUpdate from "./addAndUpdate";
import useDisclose from "./hooks/useDisclose";
import { toast } from "react-toastify";

const ContactCard = ({contact}) => {

const {isOpen, onClose, onOpen} = useDisclose();

const deleteContact = async (id) =>{
  try {
    await deleteDoc(doc(db, "contacts", id))
    toast.success("Contact deleted successfully!");
  } catch (error) {
    console.log(error);
  }
}

  return (
    <>
    <div
      key={contact.id}
      className="flex justify-between bg-yellow-200 rounded-lg p-2"
    >
      <div className="flex gap-2">
        <HiOutlineUserCircle className="text-orange-500 text-4xl" />
        <div className="">
          <h2 className="font-medium">{contact.name}</h2>
          <p className="text-sm">{contact.email}</p>
        </div>
      </div>
      <div className="flex text-3xl">
        <RiEditCircleLine onClick={onOpen} className="cursor-pointer" />
        <IoMdTrash onClick={()=> deleteContact(contact.id)} className="text-orange-500 cursor-pointer" />
      </div>
    </div>
    <AddAndUpdate contact={contact} isUpdate onClose={onClose} isOpen={isOpen}/>
  </>
  );
};

export default ContactCard;
