import React, { useContext, useEffect, useMemo, useState } from "react";
import moment from "moment";
import { userContext } from "./_app";
import Table, { indexID } from "@/components/table";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import { MdCancel } from "react-icons/md";
import dynamic from "next/dynamic";
import { RxCross2 } from "react-icons/rx";
import { Api } from "@/services/service";
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

function ServicesManagement() {
  const [user, setUser] = useContext(userContext);
  const [chapterData, setChapterData] = useState([]);
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [propertydata, setPropertyData] = useState([]);
  const [productPopup, setProductPopup] = useState(false);
  const [deleteid, setdeleteid] = useState(null);
  const [imagedata, setimagedata] = useState("");
  const [addServices, setAddServices] = useState({
    name: "",
    image: [""],
    location: "",
    type: "",
    description: "",
  });
  // const [addSubjectIcon, setAddSubjectIcon] = useState('');
  useEffect(() => {
    getService();
  }, []);
  const getService = async () => {
    // props.loader(true);
    Api("get", "/getallservice").then(
      (res) => {
        // props.loader(false);
        console.log("res================>", res);
        setPropertyData(res.data);
        // setmainList(res.data)
      },
      (err) => {
        // props.loader(false);
        console.log(err);
        // props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const submit = () => {
    console.log(addServices);
    let method = "post";
    let url = "/postservice";
    if (addServices._id) {
      url = `/updateservice/${addServices._id}`;
      method = "put";
    }

    Api(method, url, addServices).then(
      (res) => {
        console.log("Post service", res);
        setAddServices({
          name: "",
          image: "",
          location: "",
          type: "",
          description: "",
        });
        getService();
        setOpen(false);
      },
      (err) => {
        console.log(err);
        // props.loader(false);
        // props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const deleteService = async (id) => {
    // props.loader(true);
    Api("delete", `/deleteservice/${id}`, "").then(
      (res) => {
        // props.loader(false);
        console.log("res================>", res);
        getService();
        setProductPopup(false);
        setdeleteid(null);
        // setServiceList(res)
        // setmainList(res.data)
      },
      (err) => {
        // props.loader(false);
        console.log(err);
        // props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  console.log(addServices);
  const nameHandler = ({ value }) => {
    return (
      <div className=" p-4  flex flex-col items-center  justify-center">
        <p className="font-semibold text-md ">{value}</p>
        {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
      </div>
    );
  };
  const locationHandler = ({ value }) => {
    return (
      <div className=" p-4  flex flex-col items-center  justify-center">
        <p className="font-semibold text-md ">{value}</p>
        {/* <p className="font-semibold text-md ">UserID #{value.userID}</p> */}
      </div>
    );
  };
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
      <div className=" p-4  flex flex-col items-center  justify-center">
        <p className="font-semibold text-md ">{value}</p>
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
            setAddServices(row.original), setOpen(true);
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
        Header: "Name",
        accessor: "name",
        Cell: nameHandler,
      },
      {
        Header: "Location",
        accessor: "location",
        Cell: locationHandler,
      },
      {
        Header: "Image",
        accessor: "image",
        Cell: iconHandler,
      },
      {
        Header: "Property Type",
        accessor: "type",
        Cell: typeHandler,
      },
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

  const handleClose = () => {
    setOpen(false);
  };

  // const addSubject = () => {
  //     if (addServices.name === '' || addServices.icon === '' || addServices.location === '' || addServices.propertyType === '' || addServices.description === '') {
  //         setSubmitted(true);
  //         return;
  //     }
  //     return
  //     if (!addSubjectName) {
  //         props.toaster({ type: "error", message: 'Subject Name is required' });
  //         return;
  //     }

  //     if (!addSubjectIcon) {
  //         props.toaster({ type: "error", message: 'Subject Icon is required' });
  //         return;
  //     }
  //     props.loader(true);
  //     const data = {
  //         name: addSubjectName,
  //         icon: addSubjectIcon
  //     }
  //     let Url = 'add-subject'
  //     if (subjectId) {
  //         Url = `update-subject/${subjectId}`
  //     }
  //     Api("post", Url, data, router).then(
  //         async (res) => {
  //             props.loader(false);
  //             if (res?.status) {
  //                 setOpen(false)
  //                 getSubject()
  //                 setAddSubjectName('');
  //                 setAddSubjectIcon('')
  //                 setSubjectId('')
  //                 props.toaster({ type: "success", message: res?.data?.message });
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
              className="bg-custom-orange h-[57px] w-[194px] rounded-[5px] text-black text-xl font-normal flex justify-center items-center mt-5"
              onClick={() => {
                setOpen(true),
                  setAddServices({
                    name: "",
                    image: "",
                    location: "",
                    type: "",
                    description: "",
                  });
              }}
            >
              Add Services
            </button>
          </div>
        </div>
      </div>

      <div className="pt-5">
        <Table columns={columns} data={propertydata} />
      </div>
      {productPopup && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
          <div className=" relative w-[300px] md:w-[550px] h-auto  bg-white border-2 border-custom-blue rounded-md m-auto">
            <div
              className=" absolute top-2 right-2 p-1 rounded-full bg-custom-blue text-white w-12 h-12 cursor-pointer"
              onClick={() => setProductPopup(!productPopup)}
            >
              {/* <MdCancel  className="h-8 w-8" /> */}
              <RxCross2 className="h-full w-full font-semibold" />
            </div>
            {/* <h2 className="text-2xl font-semibold text-center mt-8">
              {popupPackage?.name}
            </h2> */}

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

      <div className="">
        <Dialog
          open={open}
          onClose={handleClose}
          maxWidth={false}
          // aria-labelledby="draggable-dialog-title"
        >
          <div className="md:w-[1200px] w-[990px]">
            <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
              <div className="flex justify-end items-end absolute right-[5px] top-[5px]">
                <MdCancel onClick={handleClose} className="h-8 w-8" />
              </div>
            </DialogTitle>
            <DialogContent>
              <div className="flex flex-row w-full">
                <div className="w-full mr-[5px]">
                  <p className="text-black text-lg font-semibold">Name</p>
                  <input
                    className="outline-none p-2 w-full  border border-custom-blue rounded-[7px] bg-white"
                    type="text"
                    placeholder="Name"
                    value={addServices?.name}
                    onChange={(text) => {
                      setAddServices({
                        ...addServices,
                        name: text.target.value,
                      });
                    }}
                  />
                </div>
                {/* {submitted && addServices.name === "" && (
                                <p className="text-red-700 mt-1">Name is required</p>
                            )} */}
                <div className="w-full ml-[5px]">
                  <p className="text-black text-lg font-semibold">Location</p>
                  <input
                    className="outline-none p-2 w-full  border border-custom-blue rounded-[7px] bg-white"
                    type="text"
                    placeholder="Location"
                    value={addServices?.location}
                    onChange={(text) => {
                      setAddServices({
                        ...addServices,
                        location: text.target.value,
                      });
                    }}
                  />
                </div>
                {/* {submitted && addServices.location === "" && (
                                <p className="text-red-700 mt-1">Location is required</p>
                            )} */}
              </div>
              <div className="flex flex-row w-full">
                <div className="pt-5 w-full mr-[5px]">
                  <p className="text-black text-lg font-semibold">Icon</p>

                  <div className=" border border-custom-blue rounded-[7px] overflow-hidden flex items-center">
                    <input
                      className="outline-none p-2 w-full  bg-white"
                      type="text"
                      placeholder="Image Url"
                      value={imagedata}
                      onChange={(text) => {
                        setimagedata(text.target.value);
                        //   setAddServices({
                        //     ...addServices,
                        //     image: text.target.value,
                        //   });
                      }}
                    />
                    <div className="flex justify-end">
                      <button
                        className=" w-[100px] bg-custom-orange p-1 rounded-[10px] text-white  text-center mr-[5px]"
                        //   onClick={()=>{setAddServices({...addServices,image:[...addServices.image,{image:''}]})}}
                        onClick={() => {
                          setAddServices({
                            ...addServices,
                            image: [...addServices.image, imagedata],
                          });
                          setimagedata("");
                        }}
                      >
                        Add More
                      </button>
                    </div>
                  </div>
                 <div className="">
                 {addServices.image &&
                addServices.image.map((item)=><p className="mx-[5px]">{item}</p>)}
                 </div>
                </div>
                
                {/* {submitted && addServices.icon === "" && (
                                <p className="text-red-700 mt-1">Icon is required</p>
                            )} */}

                <div className="pt-5 w-full ml-[5px]">
                  <p className="text-black text-lg font-semibold">
                    Property Type
                  </p>
                  <input
                    className="outline-none p-2 w-full  border border-custom-blue rounded-[7px] bg-white"
                    type="text"
                    placeholder="Property Type"
                    value={addServices?.type}
                    onChange={(text) => {
                      setAddServices({
                        ...addServices,
                        type: text.target.value,
                      });
                    }}
                  />
                </div>
                {/* {submitted && addServices.propertyType === "" && (
                                <p className="text-red-700 mt-1">Property Type is required</p>
                            )} */}
              </div>

              <div className="pt-5">
                <p className="text-black text-lg font-semibold">Description</p>
                <JoditEditor
                  className="editor max-h-screen overflow-auto"
                  rows={5}
                  value={addServices?.description}
                  onBlur={(text) => {
                    setAddServices({
                      ...addServices,
                      description: text,
                    });
                  }}
                />
              </div>
              {/* {submitted && addServices.description === "" && (
                                <p className="text-red-700 mt-1">Description is required</p>
                            )} */}

              <button
                className="bg-custom-orange h-[45px] w-full rounded-[7px] text-black text-base font-normal flex justify-center items-center md:mt-5 mt-5"
                onClick={submit}
              >
                {addServices._id ? "Update" : "Submit"}
              </button>
            </DialogContent>
          </div>
        </Dialog>
      </div>
    </div>
  );
}

export default ServicesManagement;
