import React, { useMemo, useState, useEffect, useContext } from "react";
import Table, { indexID } from "@/components/table";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import moment from "moment";
import isAuth from "@/components/isAuth";
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";
import Swal from "sweetalert2";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import { MdCancel } from "react-icons/md";
import { userContext } from "./_app";
import { AiOutlineCheck } from 'react-icons/ai';
import { contryCode } from "@/code";

function Notification(props) {
  const router = useRouter();
  const [chapterData, setChapterData] = useState([]);
  const [open, setOpen] = useState(false);
  const [addSubjectName, setAddSubjectName] = useState("");
  const [addSubjectIcon, setAddSubjectIcon] = useState("");
  const [bookings, setBookings] = useState([]);
  const [SortedBookings, setSortedBookings] = useState([]);
  const [SortedBookings2, setSortedBookings2] = useState([]);
  const [mainList, setmainList] = useState([]);
  const [subjectId, setSubjectId] = useState("");
  const [user, setUser] = useContext(userContext);
  const [allSelected, setAllSelected] = useState(false)
  const [selectedUser, setSelectedUser] = useState([])
  // const [notification, setNotification] = useState('')
  const [selected, setSelected] = useState([])
  const [data, setData] = useState({
    title: "",
    message: "",
    for: selectedUser,
  });

  useEffect(() => {
    getuser()
  }, []);
  const getuser = () => {
    props.loader(true);
    Api("get", '/getUsers', '', router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);
        // res.data.forEach((i) => {
        //     i.checked = false
        // })
        setBookings(res.data)
        setSortedBookings(res.data)
        setmainList(res.data)
        let tickets = new Set(res.data.map((book) => book.ticket?.title))
        // setDonationNames(Array.from(tickets))
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );

  }
  const sendNotification2 = () => {
    console.log(data)
    console.log(selectedUser)
    data.for = selectedUser
    console.log(data)
  }
  const sendNotification = () => {
    if (!data.title) {
      props.toaster({ type: "error", message: "Title Required" })
      return
    }
    if (!data.message) {
      props.toaster({ type: "error", message: "Message Required" })
      return
    }
    if (selectedUser.length === 0) {
      props.toaster({ type: "error", message: "  Please Select user from list" })
      return
    }
    data.for = selectedUser
    console.log(data)
    props.loader(true);
    Api("post", '/postnotification', data, router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        // setNotification('')
        setData({
          title: "",
          message: "",
          for: [],
        })
        setSelectedUser([])
        setAllSelected(false)
        // getuser()
        props.toaster({ type: 'success', message: res.message });
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  }
  const nameHandler = ({ value }) => {
    return (
      <div className=' p-4  flex items-center  justify-center'>
        <p className='font-semibold text-lg'>{value}</p>
      </div>
    )
  }
  const statusHandler = ({ value }) => {
    return (
      <div className=' p-4 flex items-center  justify-center'>
        <p className={`font-semibold text-lg `}>{value}</p>
      </div>
    )
  }

  useEffect(() => {
    // let updated = SortedBookings.map((book) => {
    //     if (allSelected) {
    //         book.checked = true
    //         return book
    //     }
    //     else {
    //         book.checked = false
    //         return book
    //     }
    // })
    // setSortedBookings(updated)
    if (allSelected) {
      setSelectedUser(SortedBookings.map(f => f._id))
    } else {
      setSelectedUser([])
    }
  }, [allSelected])

  const checkBoxHandler = ({ value, row }) => {
    return (
      <div className=' p-4 flex items-center  justify-center'>

        <div className={`w-5 h-5 ${selected.includes(value) && 'bg-[#FFCD03]'} ${(row.original.checked) && 'bg-[#FFCD03]'} border border-[#FFCD03] flex items-center justify-center cursor-pointer`}
          onClick={() => {
            if (selectedUser.includes(value)) {
              setSelectedUser(selectedUser.filter(f => f !== value))
            } else {
              setSelectedUser([...selectedUser, value])
            }
            console.log(selectedUser)
            // let updated = SortedBookings.map((book) => {
            //     //console.log(book)
            //     if (book._id === value) {
            //         book.checked = !book.checked
            //         return book
            //     }
            //     return book
            // })
            // setSortedBookings(updated)
          }}
        >
          <AiOutlineCheck className={`font-semibold  ${(selectedUser.includes(value)) ? 'text-black' : 'text-white'}`} />
        </div>
        {/* {' '}#{row.original._id} */}
        {value}
      </div>
    )
  }
  const columns = useMemo(() => [
    {
      Header: "UserID",
      accessor: "_id",
      Cell: checkBoxHandler
    },
    {
      Header: "UserName",
      accessor: "name",
      Cell: nameHandler
    },
    {
      Header: "Code",
      accessor: "code",
      Cell: nameHandler
    },
    {
      Header: "Phone Number",
      accessor: "phone",
      Cell: nameHandler
    },
   
    // {
    //     Header: "Email",
    //     accessor: "email",
    //     Cell: statusHandler
    // },
    // {
    //     Header: "Status",
    //     accessor: "status",
    //     Cell: nameHandler
    // },

  ], [SortedBookings, allSelected, selectedUser])
  const filterData = (event) => {
    console.log(event)
    if (event?.target?.value.length > 0) {
      const newdata = mainList.filter(f => f.userID.includes(event.target.value))
      setSortedBookings(newdata)
    } else {
      setSortedBookings(mainList)
    }
  }
  const localFilter = (text) => {
    if(text){
      const data = mainList.filter((f) =>
        f?.code?.toLowerCase().includes(text?.toLowerCase())
      );
      setSortedBookings(data)}
      else{
        setSortedBookings(mainList)

      }
    }
  return (
    <div className="bg-white min-h-full py-10 px-5">

      <div className="border-2 rounded-[15px] border-dark-blue p-5">
        <div className="md:flex justify-between">
          <div>
            <p className="text-2xl font-bold text-black MerriweatherSans">{`${moment(
              new Date()
            ).format("DD-MMM-YYYY")} , ${moment(new Date()).format(
              "dddd"
            )}`}</p>
            <p className="md:text-4xl text-3xl font-bold text-black MerriweatherSans pt-2">
              Hello <span className="text-custom-orange">{user?.fullName}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="w-full  bg-[#EFD6FF] rounded-[10px] mt-5 border-black border-[1px]">
        <div className="md:ml-20 md:mt-5 md:p-0 p-5">
          <div>
            <p className="text-2xl font-bold">Notification Broadcasting</p>
            <div></div>
          </div>
          <div>
            <div className="flex flex-row my-[15px]">
              <p className="text-lg font-bold md:pr-0 pr-5">Title</p>
              <div className="md:ml-[75px] md:w-auto w-full">
                <input
                  className="h-[40px] md:w-[320px] w-full border-black border-[1px] outline-none rounded-[5px]"
                  value={data.title}
                  onChange={(e) => {
                    setData({ ...data, title: e.target.value });
                  }}
                ></input>
              </div>
            </div>
            <textarea className="h-[150px] md:w-[95%] w-full border-black border-[1px] outline-none rounded-[20px] mt-[20px] px-[15px]"
              value={data.message}
              onChange={(e) => {
                setData({ ...data, message: e.target.value });
              }}
            ></textarea>
          </div>
          <div className="md:flex flex-row  md:mb-[60px] mt-[20px] gap-[20px]">
            <div className="md:w-[200px] w-full h-[52px] rounded-[7px] bg-[#391053] text-white flex item-center justify-center md:ml-[30px]"
              onClick={sendNotification}>
              <button>Send Notification</button>
            </div>
            <div className="self-center font-bold text-lg outline-none md:mt-0 mt-5">Sort : <select className="md:w-[170px] w-full outline-none"
            onChange={(e) =>{localFilter(e.target.value)}}
            >
              <option value={''}>Select Code</option>
              {contryCode.map((item)=><option value={item.dial_code}>{item.dial_code} {item.code}</option>)}
              </select></div>
            <div className="md:w-[200px] w-full h-[52px] rounded-[7px] bg-[#391053] text-white flex item-center justify-center md:ml-[30px]  md:mt-0 mt-5" onClick={() => setAllSelected(!allSelected)}>
              <button>{allSelected ? "Unselect all" : "Select All"}</button>
            </div>
          </div>
        </div>
      </div>

      <div className=''>
        <Table columns={columns} data={SortedBookings} />
      </div>
    </div>
  );
}

export default isAuth(Notification);
