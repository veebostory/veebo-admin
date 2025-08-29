import React, { useMemo, useState, useEffect, useContext } from "react";
import Table, { indexID } from "@/components/table";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import moment from "moment";
import isAuth from "@/components/isAuth";
import { MdOutlineDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import Swal from "sweetalert2";
import { userContext } from "./_app";
import { RxCross2 } from "react-icons/rx";

function QuizzList(props) {
  const router = useRouter();
  const [quizzData, setQuizzData] = useState([]);
  const [user, setUser] = useContext(userContext);
  const [deleteid, setdeleteid] = useState(null);
  const [productPopup, setProductPopup] = useState(false);
  const [polllist, setPollList] = useState([]);
  const [data, setData] = useState({
    question: [
      {
        que: "",
        expire: "",
        options: [
          {
            title: "",
          },
        ],
      },
    ],
    event: "",
  });
  const [popupservice, setPopUpservice] = useState(false);
  const [titledata, settitledata] = useState([]);

  useEffect(() => {
    getpolls();
    getevent();
  }, []);
  const getevent = async () => {
    props.loader(true);
    Api("get", "/getallevent", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        settitledata(res.data);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const getpolls = async () => {
    props.loader(true);
    Api("get", "/getallpoll", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setPollList(res);
        // setmainList(res.data)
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
    Api("delete", `/deletepoll/${id}`, "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        getpolls();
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
  
  const submit = () => {
    console.log(data);
    let method = "post";
    let url = "/postpoll";
    if (data._id) {
      url = `/updatepoll/${data._id}`;
      method = "put";
    }

    Api(method, url, data, router).then(
      (res) => {
        console.log("Post service", res);
        setData({
          question: [
            {
              que: "",
              expire: "",
              options: [
                {
                  title: "",
                },
              ],
            },
          ],
          event: "",

          // question: "",
          // title: "",
          // options: [
          //   {
          //     title: "",
          //   },
          // ],
        });
        // getService();
        getpolls();
        setPopUpservice(false);
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  // const getQuizz = () => {
  //     props.loader(true);
  //     Api("get", "get-quizz", "", router).then(
  //         async (res) => {
  //             props.loader(false);
  //             if (res?.status) {
  //                 console.log(res);
  //                 setQuizzData(res.data);
  //             } else {
  //                 props.toaster({ type: "success", message: res?.message });
  //             }
  //         },
  //         (err) => {
  //             props.loader(false);
  //             console.log(err);
  //             props.toaster({ type: "error", message: err?.message });
  //         }
  //     );
  // };

  // const Alert = (id) => {
  //     Swal.fire({
  //         title: "Are you sure?",
  //         text: "You want to proceed with the deletion?",
  //         icon: "warning",
  //         showCancelButton: true,
  //         cancelButtonColor: "#d33",
  //         confirmButtonText: "Delete"
  //     })
  //         .then(function (result) {
  //             if (result.isConfirmed) {

  //                 props.loader(true);
  //                 Api("delete", `deletequizz/${id}`, '', router).then(
  //                     (res) => {
  //                         console.log("res================>", res);
  //                         props.loader(false);

  //                         if (res?.status) {

  //                             getQuizz()
  //                             props.toaster({ type: "error", message: res?.data?.message });
  //                         } else {
  //                             console.log(res?.data?.message);
  //                             props.toaster({ type: "error", message: res?.data?.message });
  //                         }
  //                     },
  //                     (err) => {
  //                         props.loader(false);
  //                         console.log(err);
  //                         props.toaster({ type: "error", message: err?.data.message });
  //                     }
  //                 );
  //             } else if (result.isDenied) {
  //                 // setFullUserDetail({})
  //             }

  //         });
  // };

  const nameHandler = ({ value }) => {
    return (
      <div className=" p-4  flex flex-col items-center  justify-center">
        <p className="font-semibold text-md ">{value?.title}</p>
        {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
      </div>
    );
  };
  const expireHandler = ({ value }) => {
    return (
      <div className=" p-4  flex flex-col items-center  justify-center">
        <p className="font-semibold text-md ">
          {moment(value).format("DD/MM/YYYY hh:mm A")}{" "}
        </p>
        {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
      </div>
    );
  };
  const titleHandler = ({ value, row }) => {
    return (
      <div className=" p-4  flex flex-col items-center  justify-center">
        <p className="font-semibold text-md ">{row.original.question.length}</p>
        {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
      </div>
    );
  };
  // const optionHandler = ({ value }) => {
  //   return (
  //     <div className=" p-4  flex flex-col items-center  justify-center">
  //       <p className="font-semibold text-md ">{value}</p>
  //       {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
  //     </div>
  //   );
  // };
  const actionHandler = ({ value, row }) => {
    //console.log(row.original._id)
    return (
      <div className=" p-4  flex items-center  justify-center">
        <button
          className="h-[38px] w-[89px] bg-[#391053] text-white text-base	font-normal Poppins"
          onClick={() => {
            setData(row.original), setPopUpservice(true);
          }}
        >
          Edit
        </button>
        <button
          className="h-[38px] w-[89px] bg-[#391053] text-white text-base	font-normal Poppins ml-[20px]"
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
        Header: "Number",
        Cell: indexID,
      },
      {
        Header: "Title",
        accessor: "event",
        Cell: nameHandler,
      },
      {
        Header: "Total Question",
        accessor: "question",
        Cell: titleHandler,
      },
      // {
      //   Header: "Total Question",
      //   accessor: "expire",
      //   Cell: expireHandler,
      // },
      // {
      //   Header: "Options",
      //   accessor: "options.map((item)=>item)",
      //   Cell: optionHandler,
      // },
      {
        Header: "Action",
        accessor: "more",
        Cell: actionHandler,
      },
    ],
    []
  );

  // function name({ value, row }) {
  //     console.log(row?.original)
  //     return (
  //         < div>
  //             <p className='text-black text-base font-normal flex-wrap whitespace-normal w-56'>{value}</p>
  //         </div>
  //     )
  // }

  // function dataFormet({ row }) {
  //     return (
  //         < div>
  //             <p className='text-black text-base font-normal'>{moment(row?.original?.createdAt).format('DD-MM-YYYY')}</p>
  //         </div>
  //     )
  // }

  // function Action({ row }) {
  //     console.log(row?.original)
  //     return (
  //         < div className='flex gap-3'>
  //             <button
  //                 onClick={() => { router.push(`/create-test?id=${row?.original?._id}`) }}
  //                 className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded font-nunito'><FaRegEdit className='h-5 w-5 text-white' /></button>
  //             <button
  //                 onClick={() => { Alert(row?.original?._id); }}
  //                 className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded font-nunito'><MdOutlineDelete className='h-5 w-5 text-white' /></button>
  //         </div >
  //     )
  // }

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
          <div>
            <button
              className="bg-[#391053] h-[57px] w-[194px] rounded-[5px] text-white text-xl font-normal flex justify-center items-center mt-5"
              onClick={() => (
                setPopUpservice(!popupservice),
                setData({
                  question: [
                    {
                      que: "",
                      options: [
                        {
                          title: "",
                        },
                      ],
                    },
                  ],
                  event: "",
                })
              )}
            >
              Create Poll
            </button>
          </div>
        </div>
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
      {popupservice && (
        <div className="w-full  bg-[#EFD6FF] rounded-[10px] mt-5 border-black border-[1px]">
          <div className="md:ml-20 md:mt-5 md:p-0 p-5">
            <div>
              <p className="text-2xl font-bold">Upload Details</p>
              <div></div>
            </div>
            <div className="md:flex flex-row my-[10px]">
              <p className="text-lg font-bold">Title</p>
              <div className="md:ml-[145px]">
                <select
                  className="h-[40px] md:w-[320px] w-full border-black border-[1px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                  value={data.event}
                  onChange={(e) => {
                    setData({ ...data, event: e.target.value });
                  }}
                >
                  <option value="">Select Title</option>
                  {titledata.map((item) => (
                    <option value={item._id}>{item.title}</option>
                  ))}
                </select>
              </div>
            </div>
            {/* <div className="md:flex flex-row my-[10px]">
              <p className="text-lg font-bold">Expire Date & Time</p>
              <div className="md:ml-[45px]">
                <input
                  className="h-[40px] md:w-[320px] w-full border-black border-[1px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                  type="datetime-local"
                  value={data.expire}
                  onChange={(e) => {
                    setData({ ...data, expire: e.target.value });
                  }}
                ></input>
              </div>
            </div> */}
            {/* <div className="flex flex-row my-[20px]">
              <p className="text-lg font-bold">Expire time</p>
              <div className="ml-[83px]">
                <input className="h-[40px] w-[320px] border-black border-[1px] outline-none rounded-[5px] pl-[10px]"></input>
              </div>
            </div> */}
            <div className="flex flex-row my-[10px]">
              <p className="text-lg font-bold">Questions</p>
            </div>
            {data?.question?.map((item, i) => (
              <div className=" md:mb-[10px] mb-5 border-2 border-[#391053] p-[10px] md:mr-[10px] rounded-[10px]  grid md:grid-cols-2 gap-5">
                <div>
                  <p className="my-[5px]">Ques :- {i + 1}</p>
                  <textarea
                    className="h-[200px]  w-full border-black border-[1px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                    value={item.que}
                    placeholder="Question"
                    onChange={(e) => {
                      // setData({ ...data, que: e.target.value });
                      item.que = e.target.value;
                      setData({
                        ...data,
                      });
                    }}
                  ></textarea>
                  <div className="md:flex flex-col my-[10px]">
                    <p className="text-lg font-bold">Expire Date & Time</p>
                    <div
                    // className="md:ml-[45px]"
                    >
                      <input
                        className="h-[40px] md:w-[320px] w-full border-black border-[1px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                        type="datetime-local"
                        // value={item.expire}

                        value={(moment(item.expire).format()).slice(0,16)}
                        // onChange={(e) => {
                        //   setData({ ...data, expire: e.target.value });
                        // }}
                        onChange={(e) => {
                          // item.expire = e.target.value;
                          item.expire = moment(new Date(e.target.value)).format();
                          console.log(item.expire)
                          setData({
                            ...data,
                          });
                        }}
                      ></input>
                    </div>
                  </div>
                </div>
                <div className="md:mt-[35px] mt-5  grid md:grid-cols-2 gap-5">
                  {item?.options?.map((item2, ind) => (
                    <div className="md:mb-[20px]">
                      <input
                        className="md:w-[100%] w-full h-[52px]  border-black border-[1px] outline-none rounded-[5px] pl-[10px] text-base"
                        placeholder="Options"
                        value={item2.title}
                        onChange={(e) => {
                          item2.title = e.target.value;
                          setData({ ...data });
                        }}
                      ></input>
                    </div>
                  ))}
                  {/* <div className="mb-[20px]">
                      <input className="w-[200px] h-[52px]  border-black border-[1px] outline-none rounded-[5px]"></input>
                    </div>
                    <div className="mb-[20px]">
                      <input className="w-[200px] h-[52px]  border-black border-[1px] outline-none rounded-[5px]"></input>
                    </div>
                    <div className="mb-[20px]">
                      <input className="w-[200px] h-[52px]  border-black border-[1px] outline-none rounded-[5px]"></input>
                    </div> */}

                  <div className="">
                    {" "}
                    <div
                      className="md:w-[100%] w-full md:mb-[20px] h-[52px] rounded-[7px] bg-[#391053] text-white flex item-center justify-center "
                      onClick={() => {
                        item.options = [...item.options, { title: "" }];
                        setData({
                          ...data,
                          // question:[{options: [...item.options, { title: "" }]}],
                        });
                      }}
                    >
                      <button>Add More</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* <div className="flex flex-row justify-between"> */}
              
              <div className="md:flex md:justify-end">
                {" "}
                <div
                  className="md:w-[200px] w-full md:mb-[20px] h-[52px] rounded-[7px] bg-[#5A2675] text-white flex item-center justify-center mr-[10px] mb-[10px]"
                  onClick={() => {
                    setData({
                      ...data,
                      question: [
                        ...data.question,
                        {
                          que: "",
                          options: [
                            {
                              title: "",
                            },
                          ],
                        },
                      ],
                    });
                  }}
                >
                  <button>Add Question</button>
                </div>
              </div>
              <div
                className="md:w-[200px] w-full md:mb-[20px] h-[52px] rounded-[7px] bg-[#391053] text-white flex item-center justify-center md:mt-[-30px] "
                onClick={submit}
              >
                <button>{data._id ? "Update" : "Submit"}</button>
              </div>
            {/* </div> */}
          </div>
        </div>
      )}

      <div className="pt-5">
        <Table columns={columns} data={polllist} />
      </div>
    </div>
  );
}

export default isAuth(QuizzList);
