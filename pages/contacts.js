import React, { useMemo, useState, useEffect, useContext } from 'react'
import Table ,{ indexID }from "@/components/table";
import isAuth from '@/components/isAuth';
import { Api } from '@/services/service';
import { useRouter } from "next/router";
import { RxCrossCircled } from 'react-icons/rx'
import { RxCross2 } from 'react-icons/rx'
import moment from 'moment';
import { userContext } from './_app';

function Contects(props) {
    const router = useRouter();
    const [productPopup, setProductPopup] = useState(false)
    const [viewPopup, setviewPopup] = useState(false)
    const [userManagement, setUserManagement] = useState([]);
    const [deleteid, setdeleteid] = useState(null);
    const [popupData, setPopupData] = useState({});
    const [user, setUser] = useContext(userContext);
    const actionHandler = ({ value, row }) => {
        //console.log(row.original._id)
        return (
          <div className=" p-4  flex items-center  justify-center">
            <button
              className="h-[38px] w-[89px] bg-[#83CC25] text-white text-base	font-normal Poppins"
              onClick={() => {
                setviewPopup(true)
                // setData(row.original), setPopUpservice(true);
              }}
            >
              View
            </button>
            {/* <button
              className="h-[38px] w-[89px] bg-[#710A85] text-white text-base	font-normal Poppins ml-[20px]"
              //  onClick={() => {deleteService(row.original._id)}}
              onClick={() => {
                setProductPopup(true), setdeleteid(row.original._id);
              }}
            >
              Delete
            </button> */}
          </div>
        );
      };
    const actionHandler2 = ({ value, row }) => {
        //console.log(row.original._id)
        return (
          <div className=" p-4  flex items-center  justify-center">
            {/* <button
              className="h-[38px] w-[89px] bg-[#83CC25] text-white text-base	font-normal Poppins"
              onClick={() => {
                // setData(row.original), setPopUpservice(true);
              }}
            >
              View
            </button> */}
            <button
              className="h-[38px] w-[89px] bg-[#710A85] text-white text-base	font-normal Poppins ml-[20px]"
              //  onClick={() => {deleteService(row.original._id)}}
              onClick={() => {
                setProductPopup(true), setdeleteid(row.original._id);
              }}
            >
              Delete
            </button>
          </div>
        );
      };

    const columns = useMemo(
        () => [
            // {
            //     Header: "Id",
            //     accessor: "_id",
            //     Cell: studentName
            // },
            {
                Header: "Name",
                accessor: 'name',
                Cell: studentName
            },
            {
                Header: "Email",
                accessor: 'email',
                Cell: studentName
            },
            {
                Header: "Subject",
                accessor: 'subject',
                Cell: studentName
            },
            {
                Header: "Message",
                accessor: 'message',
                Cell: studentName
            },
            // {
            //     Header: "Subscription",
            //     accessor: "view",
            //     Cell: actionHandler,
            //   },
            {
                Header: "Action",
                accessor: "more",
                Cell: actionHandler2,
              },
           
        ],
        []
    );

    useEffect(() => {
        getUsers()
    }, []);

    const handleClose = () => {
        setProductPopup(false);
    };

    const getUsers = () => {
        props.loader(true);
        Api("get", "/getallcontact", "", router).then(
            async (res) => {
                props.loader(false);
               
                    console.log(res);
                    setUserManagement(res);
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };
    const deleteService = async (id) => {
        props.loader(true);
        Api("delete", `/deletecontact/${id}`, "", router).then(
          (res) => {
            props.loader(false);
            console.log("res================>", res);
            getUsers();
            setProductPopup(false);
            setdeleteid(null);
            // setServiceList(res)
            // setmainList(res.data)
          },
          (err) => {
            props.loader(false);
            console.log(err);
            props.toaster({ type: "error", message: err?.message });
          }
        );
      };

    function studentName({ value }) {
        return (
            < div>
                <p className='text-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }

    const imageOnError = (event) => {
        event.currentTarget.src = '/user-1.png';
        // event.currentTarget.className = "error";
    };

    return (
        <div className="bg-white min-h-full py-10 px-5">
            <div className='border-2 rounded-[15px] border-dark-blue p-5'>
                <p className='text-2xl font-bold text-black MerriweatherSans'>{`${moment(new Date()).format('DD-MMM-YYYY')} , ${moment(new Date()).format('dddd')}`}</p>
                <p className='md:text-4xl text-3xl font-bold text-black MerriweatherSans pt-2'>Hello <span className='text-custom-orange'>{user?.fullName}</span></p>
            </div>
            {productPopup && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
          <div className=" relative w-[300px] md:w-[550px] h-auto  bg-white border-2 border-custom-blue rounded-md m-auto">
            <div
              className=" absolute top-2 right-2 p-1 rounded-full bg-custom-blue text-white w-12 h-12 cursor-pointer"
              onClick={() => setProductPopup(!productPopup)}
            >
              <RxCross2 className="h-full w-full font-semibold" />
            </div>

            <div className=" w-full p-5 text-xl font-medium text-center ">
              <p>You want to delete ?</p>
            </div>
            <div className="flex justify-center">
              <button
                className="h-[50px] w-[130px] bg-[#b5301f] p-2 rounded-[10px] text-white my-[30px] text-center mx-[10px]"
                onClick={() => {
                  setProductPopup(false);
                }}
              >
                No
              </button>
              <button
                className="h-[50px] w-[130px] bg-[#0D97AE] p-2 rounded-[10px] text-white my-[30px] text-center mx-[10px]"
                onClick={() => {
                  deleteService(deleteid);
                }}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

            <div className='pt-5'>
                <Table columns={columns} data={userManagement} />
            </div>

        </div>
    )
}

export default isAuth(Contects)