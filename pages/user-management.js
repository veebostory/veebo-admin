import React, { useMemo, useState, useEffect, useContext } from 'react'
import Table ,{ indexID }from "@/components/table";
import isAuth from '@/components/isAuth';
import { Api } from '@/services/service';
import { useRouter } from "next/router";
import { RxCrossCircled } from 'react-icons/rx'
import { RxCross2 } from 'react-icons/rx'
import moment from 'moment';
import { userContext } from './_app';

function UserManagement(props) {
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
            {
                Header: "Id",
                accessor: "_id",
                Cell: studentName
            },
            {
                Header: "Name",
                accessor: 'username',
                Cell: studentName
            },
            {
                Header: "Email",
                accessor: 'email',
                Cell: studentName
            },
            // {
            //     Header: "Rewards",
            //     // accessor: 'email',
            //     Cell: reward
            // },
            // {
            //     Header: "Code",
            //     accessor: 'code',
            //     Cell: code
            // },
            // {
            //     Header: "Phone",
            //     accessor: 'phone',
            //     Cell: status
            // },
            {
                Header: "Subscription",
                accessor: "view",
                Cell: actionHandler,
              },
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
        Api("get", "/getUsers", "", router).then(
            async (res) => {
                props.loader(false);
                if (res?.status) {
                    console.log(res);
                    setUserManagement(res.data);
                } else {
                    props.toaster({ type: "success", message: res?.message });
                }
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
        Api("delete", `/deleteuser/${id}`, "", router).then(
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

    function studentID({ value }) {
        return (
            < div>
                <p className='text-custom-orange text-base font-normal'>{value}</p>
            </div>
        )
    }

    function studentName({ value }) {
        return (
            < div>
                <p className='text-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }
    function reward({ value }) {
        return (
            < div>
                <p className='text-black text-base font-normal text-center'>0</p>
            </div>
        )
    }
    

    function preparingFor({ value }) {
        return (
            < div>
                <p className='text-black text-base font-normal '>{value}</p>
            </div>
        )
    }

    function status({ value }) {
        return (
            < div>
                <p className='text-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }
    function code({ value }) {
        return (
            < div>
                <p className='text-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }

    function view({ value, row }) {
        return (
            < div>
                <button className='text-white text-base font-normal bg-custom-blue h-[38px] w-[89px] rounded-[5px]'
                    onClick={() => {
                        setProductPopup(true)
                        const data = { ...row.original }
                        setPopupData(data)
                        console.log(row.original)
                    }}>View</button>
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
            {viewPopup && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
          <div className=" relative w-[300px] md:w-[350px] h-auto  bg-[#710A85] rounded-md m-auto">
            <div
              className=" absolute top-2 right-2 p-1 rounded-full  text-white w-12 h-12 cursor-pointer"
              onClick={() => setviewPopup(!viewPopup)}
            >
              <RxCrossCircled className="h-full w-full font-semibold " />
            </div>

            {/* <div className=" w-full p-5 text-xl font-medium text-center flex items-center">
              
            </div> */}
            <div className="flex justify-center flex-col items-center py-[30px]">
            <img src="/icon.png" className='h-[100px] w-[150px]'/>
             <div className=" w-full mb-[10px] text-xl font-medium text-center  text-white">
              <p>Subscription History</p>
            </div>
             <div className=" w-full mb-[25px] text-xl font-medium text-center text-white">
              <p>School plan</p>
            </div>
              {/* <button
                className="h-[50px] w-[130px] bg-[#b5301f] p-2 rounded-[10px] text-white my-[30px] text-center mx-[10px]"
                onClick={() => {
                  setviewPopup(false);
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
              </button> */}
            </div>
          </div>
        </div>
      )}

            <div className='pt-5'>
                <Table columns={columns} data={userManagement} />
            </div>

            {/* {productPopup && <div className='fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50'>
                <div className=' relative w-[300px] md:w-[450px] h-auto bg-white border-2 border-custom-blue rounded-md m-auto'>
                    <div className=' absolute top-2 right-2 p-1 rounded-full bg-custom-blue text-white w-12 h-12 cursor-pointer'
                        onClick={handleClose}
                    >
                        <RxCross2 className='h-full w-full font-semibold' />
                    </div>

                    <div className='w-[300px] md:w-[450px]  flex items-center justify-center mt-8'>
                        {popupData?.profile && <img src={popupData?.profile} alt="" className=' w-[100px] h-[100px] rounded-full object-cover' onError={imageOnError} />}
                        {!popupData?.profile && <img src='/user-1.png' alt="" className=' w-[100px] h-[100px] rounded-full object-cover' onError={imageOnError} />}
                    </div>
                    <h2 className='text-2xl font-semibold text-center'>{popupData?.fullName}</h2>
                    <div className=' w-full  p-5 text-xl font-medium text-start'>
                        <p className='pb-1'><span className='font-bold'>Phone Number</span>{`: ${popupData?.phone}`}</p>
                        <p className='pb-1'><span className='font-bold'>Email</span>{`: ${popupData?.email}`}</p>
                        <p className='pb-1'><span className='font-bold'>Class</span>{`: ${popupData?.class}`}</p>
                        <p className='pb-1'><span className='font-bold'>Gender</span>{`: ${popupData?.gender}`}</p>
                        <p className='pb-1'><span className='font-bold'>Address</span>{`: ${popupData?.address}`}</p>
                    </div>
                </div>
            </div>} */}
        </div>
    )
}

export default isAuth(UserManagement)