import React, { useMemo, useState, useEffect } from "react";
import Table from "@/components/table";
import isAuth from "@/components/isAuth";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import moment from "moment";
import { useContext } from "react";
import { userContext } from "./_app";
import { BsGraphUp } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { IoNewspaperOutline } from "react-icons/io5";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard(props) {
  const router = useRouter();
  const [user, setUser] = useContext(userContext);
  const [userData, setUserData] = useState({});
  const [opt, setOpt] = useState({});

  useEffect(() => {
    // dashboard();
  }, []);

  const dashboard = () => {
    props.loader(true);
    Api("get", "dashboard", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          console.log(res);
          setUserData(res?.data);
          setOpt({
            labels: ["Subscriber", "Unsubscriber"],
            datasets: [
              {
                label: "Users",
                data: [res.data.users.subscriber, res.data.users.unsubscriber],
                backgroundColor: ["#020973", "#2A61F0"],
                borderColor: ["black", "black"],
                borderWidth: 1,
              },
            ],
          });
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

  return (
    <div className="bg-white min-h-full py-10 px-5">
      <div className="border-2 rounded-[15px] border-dark-blue p-5">
        <p className="text-2xl font-bold text-black MerriweatherSans">{`${moment(
          new Date()
        ).format("DD-MMM-YYYY")} , ${moment(new Date()).format("dddd")}`}</p>
        <p className="md:text-4xl text-3xl font-bold text-black MerriweatherSans pt-2">
          Hello <span className="text-custom-orange">{user?.fullName}</span>
        </p>
      </div>
      <div className=" grid md:grid-cols-2 gap-4 mt-[20px]">
        <div className="bg-[#710A85] p-4 flex rounded-[14px] ">
          <div className="w-full">
            <p className="text-white text-2xl font-normal MicrosoftSansSerif">
            Total user visits
            </p>
            <p className="text-white text-2xl font-normal MicrosoftSansSerif">
              Total Users
            </p>
          </div>
          <div className="w-14 h-full flex justify-end items-start">
            <BsGraphUp className="h-[35px] w-[35px] text-white" />
          </div>
        </div>
        <div className="bg-[#710A85] p-4 flex rounded-[14px]">
          <div className="w-full">
            <p className="text-white text-2xl font-normal MicrosoftSansSerif">
            Subscribed users
            </p>
            <p className="text-white text-2xl font-normal MicrosoftSansSerif">
              60 Users
            </p>
          </div>
          <div className="w-14 h-full flex justify-end items-start">
            <FaUser className="h-[35px] w-[35px] text-white" />
          </div>
        </div>
        {/* <div className="bg-[#710A85] p-4 flex rounded-[14px]">
          <div className="w-full">
            <p className="text-white text-2xl font-normal MicrosoftSansSerif">
              Ongoing Transactions
            </p>
            <p className="text-white text-2xl font-normal MicrosoftSansSerif">
              60 Transactions
            </p>
          </div>
          <div className="w-14 h-full flex justify-end items-start">
            <IoNewspaperOutline className="h-[35px] w-[35px] text-white" />
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default isAuth(Dashboard);
