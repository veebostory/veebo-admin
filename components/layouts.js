/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/exhaustive-deps */
import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useEffect, useContext } from "react";
import { IoList, IoCloseCircleOutline } from "react-icons/io5";
import { Context, userContext } from "@/pages/_app";
import { Api } from "../services/service";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import * as rdd from "react-device-detect";
import { MdDashboard, MdOutlineSubscriptions,MdPriceCheck } from "react-icons/md";
import { FaUser } from "react-icons/fa6";
import { BiBookContent } from "react-icons/bi";
import { FaQuestion } from "react-icons/fa6";
import { FaSquarePollHorizontal } from "react-icons/fa6";
import { MdEventNote } from "react-icons/md";
import { IoMdNotifications } from "react-icons/io";

const menuItems = [
  {
    href: "/",
    title: "Dashboard",
    icon: <MdDashboard />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  // {
  //   href: "/services-management",
  //   title: "Services Management",
  //   icon: <FaUser />,
  //   activeIcon: "/home.png",
  //   access: ["USER", "ORG", "ADMIN"],
  // },
  {
    href: "/user-management",
    title: "User Management",
    icon: <FaUser />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/price-management",
    title: "Price Management",
    icon: <MdPriceCheck />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  // {
  //   href: "/poll",
  //   title: "Poll",
  //   icon: <FaSquarePollHorizontal />,
  //   activeIcon: "/home.png",
  //   access: ["USER", "ORG", "ADMIN"],
  // },

  {
    href: "/contacts",
    title: "Contact",
    icon: <FaUser />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },

  // {
  //   href: "/faq",
  //   title: "FAQ",
  //   icon: <FaQuestion />,
  //   activeIcon: "/home.png",
  //   access: ["USER", "ORG", "ADMIN"],
  // },
  // {
  //   href: "/subscription-management",
  //   title: "Subscription",
  //   icon: <MdOutlineSubscriptions />,
  //   activeIcon: "/home.png",
  //   access: ["USER", "ORG", "ADMIN"],
  // },
  // {
  //   href: "/content-management",
  //   title: "Content Management",
  //   icon: <BiBookContent />,
  //   activeIcon: "/home.png",
  //   access: ["USER", "ORG", "ADMIN"],
  // },
];

const Layout = ({ children, loader, toaster }) => {
  const [toggleDrawer, setToggleDrawer] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [pageShow, setPageShow] = useState(false);
  const [orgList, setOrgList] = useState([]);
  const [userDetail, setUserDetail] = useState({});
  const [initial, setInitial] = useContext(Context);
  const [user, setUser] = useContext(userContext);
  const [userName, setUserName] = useState("ADMIN");
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [organizationOpen, setOrganizationOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setOrganizationOpen(false);
  };

  useEffect(() => {
    setMobile(rdd.isMobile);
    if (rdd.isBrowser) {
      setToggleDrawer(true);
    }
    getUserDetail();
  }, [mobile]);

  const getUserDetail = () => {
    const user = localStorage.getItem("userDetail");
    if (!!user) {
      setUserDetail(JSON.parse(user));
      setUser(JSON.parse(user));
    } else {
      if (router.route !== "/" && router.route !== "/signup") {
        router.push("/");
      }
    }
  };

  useEffect(() => {
    getusername();
    router.events.on("routeChangeComplete", () => {});
  }, [user, initial]);

  const getOrg = () => {
    loader(true);
    Api("get", "organizations", "", router).then(
      async (res) => {
        loader(false);
        // ;
        if (res?.status) {
          setOrgList(res.data.users);
        } else {
          toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        loader(false);
        toaster({ type: "error", message: err.message });
        console.log(err);
      }
    );
  };

  const getusername = () => {
    setUserName(user.username);
    console.log(userName, initial);
  };

  return (
    <div className="md:min-h-screen flex sm:flex-1 flex-col">
      {router.route !== "/login" && router.route !== "/signup" && (
        <header
          className={`bg-[#710A85] fixed top-0 w-full h-16 flex  font-semibold uppercase shadow-lg z-30 ${
            toggleDrawer && user?.id !== "6450e9bef4d2cc08c2ec0431"
              ? "ml-60"
              : "ml-0"
          }`}
        >
          <div className="flex justify-center items-center  ">
            {mobile && (
              <IoList
                className="text-white h-8 w-8 mx-5"
                onClick={() => {
                  setToggleDrawer(!toggleDrawer);
                }}
              />
            )}
            {/* <div
              className={`flex-1  justify-center items-center ${toggleDrawer ? "hidden md:flex" : "flex"
                }`}
            >
              <div className="h-8 w-8 relative ml-0 md:ml-10  ">
                <img
                  src={user?.profile || "/user-1.png"}
                  alt="icon"
                  className="rounded-full cursor-pointer"
                />
              </div>
              <h2 className="text-white text-base font-normal ml-2 normal-case">
                {userName}
              </h2>
            </div> */}

            <div
              className={`flex-1  fixed right-5 justify-end ${
                toggleDrawer ? "hidden md:flex" : "flex"
              }`}
            >
              <div
                className="flex-1 flex justify-center item-center cursor-pointer"
                onClick={handleClickOpen}
              >
                <div className="flex justify-center items-center">
                  <h2 className="text-white text-base font-normal	 normal-case text-center pr-2"></h2>
                  <img className="h-9 w-9" src="/logoutBtn.png" />
                </div>
              </div>
            </div>
          </div>
        </header>
      )}
      {router.route !== "/login" &&
        router.route !== "/signup" &&
        toggleDrawer &&
        user?.id !== "6450e9bef4d2cc08c2ec0431" && (
          <aside className={`bg-[#710A85] w-60  fixed  min-h-screen z-40 `}>
            <div className="p-4 flex justify-center items-center">
              <div className="w-[180px] h-[180px] bg-[#710A85] rounded-full flex justify-center items-center ">
                <img
                  src="/icon.png"
                  className="rounded-md overflow-hidden w-[180px] h-[180px] object-contain"
                />
              </div>
            </div>

            <nav className="border-t-2 border-white">
              <ul>
                {menuItems.map((item) => (
                  <div key={item.title}>
                    <li
                      className={`${
                        router.route === item.href
                          ? "bg-[#BD2ADA]"
                          : "bg-[#710A85]"
                      } py-2  flex  px-5 border-b-2 border-white align-middle`}
                      onClick={() => {
                        router.push(item.href);
                        if (mobile) {
                          setToggleDrawer(!toggleDrawer);
                        }
                      }}
                    >
                      <div
                        className={`flex justify-center align-middle text-white cursor-pointer text-base	`}
                      >
                        {item.icon}
                      </div>

                      <Link href={item.href}>
                        <p
                          className={`flex ml-2 font-normal cursor-pointer text-white  text-sm font-nunito `}
                        >
                          {item.title}
                        </p>
                      </Link>
                    </li>
                  </div>
                ))}
              </ul>
            </nav>
          </aside>
        )}
      <div className="flex flex-col md:flex-row z-0 h-full  md:mt-0 mt-10">
        <main
          className={
            router.route !== "/login" &&
            router.route !== "/signup" &&
            toggleDrawer &&
            user?.id !== "6450e9bef4d2cc08c2ec0431"
              ? " md:pl-60 md:w-full  md:pt-16"
              : "flex-1"
          }
        >
          {children}
        </main>
      </div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="draggable-dialog-title"
      >
        <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
          Alert
        </DialogTitle>
        <DialogContent>
          <DialogContentText>Do you want to logout ?</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              router.push("/login");
              localStorage.clear();
              setOpen(false);
              setUser({});
              setInitial({});
            }}
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={organizationOpen} onClose={handleClose}>
        <div className="px-5 pt-20 pb-5 border-2  border-custom-blue bg-black relative overflow-hidden w-80">
          <IoCloseCircleOutline
            className="text-custom-blue h-8 w-8 absolute right-2 top-2"
            onClick={handleClose}
          />
          <p className="text-white text-lg font-semibold">Organization</p>
          <select
            className="w-full bg-white text-white border-2 border-custom-blue rounded-md p-2 mt-2 outline-none"
            value={JSON.stringify(initial)}
            onChange={(text) => {
              setInitial(JSON.parse(text.target.value));
              handleClose();
            }}
          >
            <option value={JSON.stringify({})}>Select</option>
            {orgList.map((item) => (
              <option value={JSON.stringify(item)} key={item._id}>
                {item.username}
              </option>
            ))}
          </select>
        </div>
      </Dialog>
    </div>
  );
};

export default Layout;
