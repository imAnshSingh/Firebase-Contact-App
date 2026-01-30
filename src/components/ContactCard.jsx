import { HiOutlineUserCircle } from "react-icons/hi";
import { IoMdTrash } from "react-icons/io";
import { RiEditCircleLine } from "react-icons/ri";

const ContactCard = ({contact}) => {
  return (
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
        <RiEditCircleLine className="cursor-pointer" />
        <IoMdTrash className="text-orange-500 cursor-pointer" />
      </div>
    </div>
  );
};

export default ContactCard;
