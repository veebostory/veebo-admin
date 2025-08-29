import React, { useMemo, useState, useEffect, useContext } from "react";
import Table, { indexID } from "@/components/table";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import moment from "moment";
import isAuth from "@/components/isAuth";
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";
import Swal from "sweetalert2";
import { userContext } from "./_app";
import { RxCross2 } from "react-icons/rx";

function CreateEvent(props) {
  const router = useRouter();
  const [chapterData, setChapterData] = useState([]);
  const [user, setUser] = useContext(userContext);
  const [deleteid, setdeleteid] = useState(null);
  const [productPopup, setProductPopup] = useState(false);
  const [base64, setBase64] = useState('');
  const [fileName, setFileName] = useState('');
  const [data, setData] = useState({
    title: "",
    description: "",
    img: "",
  });
  const [popupservice, setPopUpservice] = useState(false);

  useEffect(() => {
    getevent();
  }, []);

  const getevent = async () => {
    props.loader(true);
    Api("get", "/getallevent", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setChapterData(res.data);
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
    Api("delete", `/deleteevent/${id}`, "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        getevent();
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
    data.img=base64
    console.log(data);
    let method = "post";
    let url = "/postevent";
    if (data._id) {
      url = `/updateevent/${data._id}`;
      method = "put";
    }

    Api(method, url, data, router).then(
      (res) => {
        console.log("Post service", res);
        setData({
          title: "",
          description: "",
          img: "",
          expire: "",
        });
        getevent();
        // getService();
        setPopUpservice(false);
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
 console.log(base64)

  const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
          setFileName(file.name);
          const reader = new FileReader();
          reader.onloadend = () => {
              const base64String = reader.result;
              setBase64(base64String);
          };
          reader.readAsDataURL(file);
      }
  };
  // const getChapter = () => {
  //     props.loader(true);
  //     Api("get", "get-chapter", "", router).then(
  //         async (res) => {
  //             props.loader(false);
  //             if (res?.status) {
  //                 console.log(res);
  //                 setChapterData(res.data);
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

  const Alert = (id, sub_id) => {
    console.log(id, sub_id);
    return;
    Swal.fire({
      title: "Are you sure?",
      text: "You want to proceed with the deletion?",
      icon: "warning",
      showCancelButton: true,
      cancelButtonColor: "#d33",
      confirmButtonText: "Delete",
    }).then(function (result) {
      if (result.isConfirmed) {
        props.loader(true);
        Api("delete", `deletechapter/${id}?sub_id=${sub_id}`, "", router).then(
          (res) => {
            console.log("res================>", res);
            props.loader(false);

            if (res?.status) {
              getChapter();
              props.toaster({ type: "error", message: res?.data?.message });
            } else {
              console.log(res?.data?.message);
              props.toaster({ type: "error", message: res?.data?.message });
            }
          },
          (err) => {
            props.loader(false);
            console.log(err);
            props.toaster({ type: "error", message: err?.message });
          }
        );
      } else if (result.isDenied) {
        // setFullUserDetail({})
      }
    });
  };
  const nameHandler = ({ value }) => {
    return (
      <div className=" p-4  flex flex-col items-center  justify-center">
        <p className="font-semibold text-md ">
          {value}
        </p>
        {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
      </div>
    );
  };
  const nameHandler2 = ({ value }) => {
    return (
      <div className=" p-4  flex flex-col items-center  justify-center">
        <p className="font-semibold text-md ">
          {moment(value).format("DD/MM/YYYY hh:mm A")}{" "}
        </p>
        {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
      </div>
    );
  };
  // const locationHandler = ({ value }) => {
  //   return (
  //     <div className=" p-4  flex flex-col items-center  justify-center">
  //       <p className="font-semibold text-md ">{value}</p>
  //       {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
  //     </div>
  //   );
  // };
  const typeHandler = ({ value }) => {
    return (
      <div className=" p-4  flex flex-col items-center  justify-center">
        <p className="font-semibold text-md ">{value}</p>
        {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
      </div>
    );
  };
  const descriptionhandel = ({ value }) => {
    return (
      <div className=" p-4  flex flex-col items-center  justify-center  whitespace-normal ">
        <p className="font-semibold text-md  max-w-[300px]">{value}</p>
        {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
      </div>
    );
  };

  const iconHandler = ({ value, row }) => {
    return (
      <div className=" p-4  flex items-center  justify-center gap-4">
        {/* <p className="font-semibold text-md text-blue-400">{value}</p> */}
        <img src={value} className="h-[50px] w-[50px]" />
        {/* <img src="https://png.pngtree.com/png-clipart/20190614/original/pngtree-info-vector-icon-png-image_3791375.jpg" className="h-[50px] w-[50px]"/> */}
      </div>
    );
  };
  const actionHandler = ({ value, row }) => {
    //console.log(row.original._id)
    return (
      <div className=" p-4  flex items-center  justify-center">
        <button
          className="h-[38px] w-[89px] bg-custom-blue text-custom-darkBlack text-white	font-normal Poppins"
          onClick={() => {
            setData(row.original);
            setPopUpservice(true);
            // , setOpen(true);
          }}
        >
          Edit
        </button>
        <button
          className="h-[38px] w-[89px] bg-custom-blue text-custom-darkBlack text-white	font-normal Poppins ml-[20px]"
          onClick={() => {
            setProductPopup(true), setdeleteid(row.original._id);
          }}
        >
          Delete
        </button>
        {/* <button className="h-[38px] w-[89px] bg-custom-blue text-custom-darkBlack text-white	font-normal Poppins ml-[20px]">
          Close
        </button> */}
      </div>
    );
  };
  const columns = useMemo(
    () => [
      // {
      //     Header: "No",
      //     Cell: indexID,
      // },
      {
        Header: "Title",
        accessor: "title",
        Cell: nameHandler,
      },
      // {
      //   Header: "Location",
      //   accessor: "location",
      //   Cell: locationHandler,
      // },
      {
        Header: "Image",
        accessor: "img",
        Cell: iconHandler,
      },
      // {
      //   Header: "Expire",
      //   accessor: "expire",
      //   Cell: nameHandler,
      // },
      // {
      //   Header: "Property Type",
      //   accessor: "type",
      //   Cell: typeHandler,
      // },
      {
        Header: "Description",
        accessor: "description",
        Cell: descriptionhandel,
      },

      {
        Header: "ACTION",
        Cell: actionHandler,
      },
    ],
    []
  );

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
              onClick={() => setPopUpservice(!popupservice)}
            >
              Create Event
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
              <div className="md:ml-[173px]">
                <input
                  className="h-[40px] md:w-[320px] w-full border-black border-[1px] outline-none rounded-[5px] px-2 md:mt-0 mt-2"
                  value={data.title}
                  onChange={(e) => {
                    setData({ ...data, title: e.target.value });
                  }}
                ></input>
              </div>
            </div>
            <div className="md:flex flex-row my-[10px]">
              <p className="text-lg font-bold">Description</p>
              <div className="md:ml-[110px]">
                <textarea
                  className="h-[150px] md:w-[320px] w-full border-black border-[1px] outline-none rounded-[5px] px-2 md:mt-0 mt-2"
                  value={data.description}
                  onChange={(e) => {
                    setData({ ...data, description: e.target.value });
                  }}
                ></textarea>
              </div>
            </div>
            <div className="md:flex flex-row my-[10px]">
              <p className="text-lg font-bold">Image</p>
              <div className="md:ml-[160px] h-[40px] md:w-[320px] w-full  border-black border-[1px]  rounded-[5px] px-2 md:mt-0 mt-2 flex justify-between bg-white" >
                {" "}
                <input
                  className=" outline-none flex hidden"
                  // value={data.img}
                  type="file"
                  id="file-upload"
                  placeholder="Upload Image"
                  onChange={handleFileChange}
                  // onChange={(e) => {
                  //   setData({ ...data, img: e.target.value });
                  // }}
                >
                </input>
                <input
                  className=" outline-none flex md:w-[250px]"
                  value={data.img}
                  // type="file"
                  id="file-upload"
                  placeholder="Upload Image"
                  onChange={(e) => {
                    setData({ ...data, img: e.target.value });
                  }}
                >
                </input>
                {/* <p className="text-center self-center">Upload Image</p> */}
                <label for="file-upload"><img src="/upload.png" className="h-[35px]"/></label>
              </div>
            </div>
            {/* <div className="md:flex flex-row my-[10px]">
              <p className="text-lg font-bold">Expire Date & Time</p>
              <div className="md:ml-[45px]">
                {" "}
                <input
                  type="datetime-local"
                  className="h-[40px] md:w-[320px] w-full  border-black border-[1px] outline-none rounded-[5px] px-2 md:mt-0 mt-2"
                  value={data.expire}
                  onChange={(e) => {
                    setData({ ...data, expire: e.target.value });
                  }}
                ></input>
              </div>
            </div> */}
            <div
              className="md:w-[200px] w-full h-[52px] md:ml-[215px] rounded-[7px] bg-[#391053] text-white flex item-center justify-center md:mb-[30px] md:mt-0 mt-5"
              onClick={submit}
            >
              <button>Submit</button>
            </div>
          </div>
        </div>
      )}
      <div className="">
        <Table columns={columns} data={chapterData} />
      </div>
    </div>
  );
}

export default isAuth(CreateEvent);
