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

function Price(props) {
  const router = useRouter();
  const [user, setUser] = useContext(userContext);
  const [plandata, setplandata] = useState([]);
  const [data, setData] = useState({
    plantype: "",
    price: "",
    month: "",
    device: "",
    currency: "",
    is_best: "",
    extra_feature: [{ key: '' }]
  });

  useEffect(() => {
    getplan();
  }, []);
  const getplan = async () => {
    props.loader(true);
    Api("get", "/getallplan", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setplandata(res.data);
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
    let url = "/postplan";
    if (data._id) {
      url = `/updateplan/${data._id}`;
      method = "put";
    }

    if (data.is_best === 'true') {
      data.is_best = true
    }
    if (data.is_best === 'false') {
      data.is_best = false
    }
    Api(method, url, data, router).then(
      (res) => {
        console.log("Post service", res);
        setData({
          plantype: "",
          price: "",
          month: "",
          device: "",
          currency: "",
          is_best: "",
          extra_feature: [{ key: '' }]
        });
        getplan();
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  function studentName({ value }) {
    return (
      <div>
        <p className="text-black text-base font-normal text-center">{value}</p>
      </div>
    );
  }
  const actionHandler = ({ value, row }) => {
    //console.log(row.original._id)
    return (
      <div className=" p-4  flex items-center  justify-center">
        <button
          className="h-[38px] w-[89px] bg-custom-blue text-custom-darkBlack text-white	font-normal Poppins"
          onClick={() => {
            console.log(row?.original)
            setData({ ...row.original, extra_feature: row?.original?.extra_feature?.length > 0 ? row?.original?.extra_feature : [{ key: '' }] })
          }}
        >
          Edit
        </button>
        {/* <button
          className="h-[38px] w-[89px] bg-custom-blue text-custom-darkBlack text-white	font-normal Poppins ml-[20px]"
          onClick={() => {
            setProductPopup(true), setdeleteid(row.original._id);
          }}
        >
          Delete
        </button> */}
      </div>
    );
  };
  const columns = useMemo(
    () => [
      {
        Header: "No",
        Cell: indexID,
      },
      {
        Header: "Plan",
        accessor: "plantype",
        Cell: studentName,
      },
      {
        Header: "Currency",
        accessor: "currency",
        Cell: studentName,
      },
      {
        Header: "Price",
        accessor: "price",
        Cell: studentName,
      },
      {
        Header: "Month",
        accessor: "month",
        Cell: studentName,
      },
      {
        Header: "Device",
        accessor: "device",
        Cell: studentName,
      },
      {
        Header: "Action",
        accessor: "more",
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
              Hello <span className="text-custom-orange">{user?.username}</span>
            </p>
          </div>
          {/* <div>
            <button
              className="bg-[#391053] h-[57px] w-[194px] rounded-[5px] text-white text-xl font-normal flex justify-center items-center mt-5"
              onClick={() => setPopUpservice(!popupservice)}
            >
              Create Event
            </button>
          </div> */}
        </div>
      </div>
      <div className="w-full   rounded-[10px] mt-5 border-[#710A85] border-[1px]">
        <div className="md:ml-20  flex flex-row ">
          <div className="my-[20px]">
            <p className="text-[24px] font-bold text-[#710A85] my-[20px]">
              Subscription type
            </p>
            <p className="text-[24px] font-bold text-[#710A85] my-[20px]">
              Currency
            </p>
            <p className="text-[24px] font-bold text-[#710A85] my-[20px]">
              Price
            </p>
            <p className="text-[24px] font-bold text-[#710A85] my-[20px]">
              Month
            </p>
            <p className="text-[24px] font-bold text-[#710A85] my-[20px]">
              Number of Device
            </p>
            <p className="text-[24px] font-bold text-[#710A85] my-[20px]">
              Best Seller
            </p>
            <p className="text-[24px] font-bold text-[#710A85] my-[20px]">
              Extra Feature
            </p>
          </div>
          <div className="md:ml-[150px] my-[20px]">
            <div className="my-[20px]">
              <select
                className="h-[40px] md:w-[320px] w-full border-[#710A85] border-[1.5px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                value={data.plantype}
                onChange={(e) => {
                  setData({ ...data, plantype: e.target.value });
                }}
              >
                <option value="">Select Type of subscription</option>
                <option value="Basic Individual Plan">
                  Basic Individual Plan
                </option>
                <option value="Premium Individual Plan">
                  Premium Individual Plan
                </option>
                <option value="Educational School Plan">Educational School Plan</option>
                {/* {titledata.map((item) => (
                    <option value={item._id}>{item.title}</option>
                  ))} */}
              </select>
            </div>
            <div className="my-[20px]">
              <select
                className="h-[40px] md:w-[320px] w-full border-[#710A85] border-[1.5px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                value={data.currency}
                onChange={(e) => {
                  setData({ ...data, currency: e.target.value });
                }}
              >
                <option value="">Select Currency Type</option>
                <option value="€">
                  € (EURO)
                </option>
                <option value="£">
                  £ (GBP)
                </option>
                <option value="$">$ (DOLLOR)</option>
              </select>
            </div>
            <div className="my-[20px]">
              <input
                className="h-[40px] md:w-[320px] w-full border-[#710A85] border-[1.5px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                placeholder="Price"
                value={data.price}
                onChange={(e) => {
                  setData({ ...data, price: e.target.value });
                }}
              ></input>
            </div>
            <div className="my-[20px] flex">
              <input
                className="h-[40px] md:w-[320px] w-full border-[#710A85] border-[1.5px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                placeholder="Month"
                type="number"
                min={1}
                value={data.month}
                onChange={(e) => {
                  const d = e.target.value
                  console.log(d)
                  if ((d > 0 && d < 13) || d === '') {
                    setData({ ...data, month: d });
                  }
                }}
              ></input>
              <p className="self-center ml-[10px]">{"(use 1 to 12 only)"}</p>
            </div>
            <div className="my-[20px] flex flex-col md:flex-row">
              <input
                className="h-[40px] md:w-[320px] w-full border-[#710A85] border-[1.5px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                placeholder="Number of Device"
                type="number"
                value={data.device}
                onChange={(e) => {
                  setData({ ...data, device: e.target.value });
                }}
              ></input>
              <p className="self-center ml-[10px]">{"(use 0 for unlimited device)"}</p>
            </div>
            <div className="my-[20px]">
              <select
                className="h-[40px] md:w-[320px] w-full border-[#710A85] border-[1.5px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                value={data.is_best}
                onChange={(e) => {
                  setData({ ...data, is_best: e.target.value });
                }}
              >
                <option value="">Select Best Seller</option>
                <option value={true}>
                  Yes
                </option>
                <option value={false}>
                  No
                </option>
              </select>
            </div>
            {data.extra_feature.map((item, i) => (<div key={i} className="my-[20px] flex flex-col md:flex-row">
              <p className="self-center mr-2">{i + 1}.</p>
              <input
                className="h-[40px] md:w-[320px] w-full border-[#710A85] border-[1.5px] outline-none rounded-[5px] pl-[10px] md:mt-0 mt-2"
                placeholder="New Feature"
                type="text"
                value={item.key}
                onChange={(e) => {
                  console.log(e.target.value)
                  item.key = e.target.value
                  console.log(item)
                  setData({ ...data })
                  // setData({ ...data, extra_feature: [...data.extra_feature] });
                }}
              ></input>
              <p className="self-center ml-[10px] bg-[#710A85] text-white p-2 rounded-md cursor-pointer" onClick={() => {
                const d = data.extra_feature.filter(f => f.key !== item.key)
                console.log(d)
                setData({ ...data, extra_feature: d })
              }}>Remove Feature</p>
              {data.extra_feature.length === i + 1 && <p className="self-center ml-[10px] bg-[#710A85] text-white p-2 rounded-md cursor-pointer" onClick={() => {
                data.extra_feature.push({ key: '' })
                setData({ ...data })
              }}>Add more Feature</p>}
            </div>))}
            <div>
              <button
                className="bg-[#710A85] h-[47px] w-[144px] rounded-[5px] text-white text-xl font-normal flex justify-center items-center my-5"
                onClick={() => submit()}
              >
                {data._id ? "Update" : "Submit"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className='pt-5'>
        <Table columns={columns} data={plandata} />
      </div>
    </div>
  );
}

export default isAuth(Price);
