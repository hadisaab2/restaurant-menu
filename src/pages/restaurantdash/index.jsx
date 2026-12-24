import React, { useEffect, useState, lazy, Suspense } from "react";
import axios from "axios";
import {
  CateogoryIcon,
  Container,
  Content,
  ProfileIcon,
  Sidebar,
  SidebarBottom,
  SidebarContent,
  SidebarTop,
  Username,
  Tab,
  TabText,
  Title,
  Header,
  Path,
  Logout,
  BurgerIcon,
  MobileSidebar,
  MobileSidebarBackdrop,
  CloseIcon,
  LogoutMobile,
  AccessNotice,
  AccessNoticeTitle,
  AccessNoticeText
} from "./style";
import Products from "./products";
import Settings from "./settings";
import Categories from "./categories";
import { getCookie, deleteCookie } from "../../utilities/manageCookies";
import { useNavigate } from "react-router-dom";
import { ADMINSIGNIN } from "../../routes/URLs";
import Report from "./report";
import Feedbacks from "./feedbacks";
import QuestionsSuggestions from "./questions";
import Orders from "./orders";
import RegisteredCustomers from "./registeredCustomers";
import Customers from "./customers";
import Analytics from "./analytics";
import Dashboard from "./dashboard";
import { engageSections } from "./engage/sections";
import { ExportButtons, Muted, Row } from "./kit";

// Excel / CSV export above the Feedback and Messages pages.
const ExportBar = ({ label, path, name }) => (
  <div style={{ padding: "12px 16px 0", "--line": "#e6e8ec", "--ink": "#16181d", "--muted": "#5d6470", "--bad": "#b42318", "--brand": "#1f2937" }}>
    <Row $between $wrap>
      <Muted $small>{label}</Muted>
      <ExportButtons path={path} name={name} />
    </Row>
  </div>
);

const ClinicManager = lazy(() => import("../superadmin/clinic"));
const EngageSection = lazy(() => import("./engage"));
const Reports = lazy(() => import("./reports"));
const Today = lazy(() => import("./today"));



// embedded: shown inside the superadmin's restaurant editor (pages/ownerView),
// where signing out would mean nothing, so the logout buttons are hidden.
export default function RestaurantDash({ embedded = false }) {
  const [section, setSection] = useState("Dashboard");
  const [products, setProducts] = useState([]);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [userInformation, setUserInformation] = useState({});


  const navigate = useNavigate();

  useEffect(() => {
    const storedUserInfo = getCookie("userInfo") || "{}";
    setUserInformation(JSON.parse(storedUserInfo));
  }, []);

  // Load restaurant features to check VIP access
  const [restaurantFeatures, setRestaurantFeatures] = useState(null);

  useEffect(() => {
    const restaurantName = userInformation?.restaurant_name;
    if (!restaurantName) return;
    const token = getCookie("accessToken");
    if (!token) return;
    axios.get(`${process.env.REACT_APP_BASE_URL}/restaurants/${restaurantName}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(({ data }) => {
      try {
        const restaurant = data?.data || data;
        console.log("[VIP DEBUG] restaurant_name:", restaurantName, "is_vip:", restaurant?.is_vip, "full response keys:", Object.keys(restaurant || {}));
        const features = typeof restaurant?.features === "string" ? JSON.parse(restaurant.features) : restaurant?.features;
        setRestaurantFeatures(features || {});
        setIsVip(!!restaurant?.is_vip);
        setBusinessType(restaurant?.business_type || "restaurant");
        setRestaurantId(restaurant?.restaurant_id || restaurant?.id || null);
      } catch (e) { console.log("[VIP DEBUG] catch error:", e); setRestaurantFeatures({}); }
    }).catch((e) => { console.log("[VIP DEBUG] API error:", e); setRestaurantFeatures({}); });
  }, [userInformation?.restaurant_name]);

  const [isVip, setIsVip] = useState(false);
  const [businessType, setBusinessType] = useState("restaurant");
  const [restaurantId, setRestaurantId] = useState(null);

  // VIP features are enabled when is_vip flag is set by superadmin
  const isVipEnabled = isVip;

  const isTheme3Or4 = isVipEnabled;
  const isFeedbacksSection = section === "Feedbacks";
  const isQuestionsSection = section === "QuestionsSuggestions";
  const isOrdersSection = section === "Orders";
  const isCustomersSection = section === "Customers";
  const isRegisteredCustomersSection = section === "RegisteredCustomers";
  const isAnalyticsSection = section === "Analytics" || section === "Reports";
  const isRestrictedSection =
    isFeedbacksSection ||
    isQuestionsSection ||
    isOrdersSection ||
    isCustomersSection ||
    isRegisteredCustomersSection ||
    isAnalyticsSection;

  const onClickBurger=()=>{
    setShowMobileSidebar(!showMobileSidebar)
  }

  const handlesection = (section) => {
    const restrictedSections = [
      "Feedbacks",
      "QuestionsSuggestions",
      "Orders",
      "Customers",
      "RegisteredCustomers",
      "Analytics",
      "Reports",
    ];
    if (restrictedSections.includes(section) && !isTheme3Or4) {
      setShowMobileSidebar(false);
      return;
    }
    setSection(section);
    setShowMobileSidebar(false);
  };

  useEffect(() => {
    if (showMobileSidebar) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
    return undefined;
  }, [showMobileSidebar]);

  


  const sectionLabelMap = {
    Dashboard: "Dashboard",
    Categories: "Categories",
    Products: "Products",
    Settings: "Settings",
    Report: "Report",
    Feedbacks: "Feedbacks",
    QuestionsSuggestions: "Questions & Suggestions",
    Orders: "Orders started",
    Customers: "Customers",
    RegisteredCustomers: "Registered customers",
    Analytics: "Analytics",
    Reports: "Reports",
    Clinic: "Clinic Management",
  };

  const isClinic = businessType === "clinic";
  const engageTabs = engageSections(restaurantFeatures || {});
  engageTabs.forEach((t) => { sectionLabelMap[t.key] = t.label; });

  return (
    <Container>
      <MobileSidebarBackdrop
        $open={showMobileSidebar}
        onClick={() => setShowMobileSidebar(false)}
        aria-hidden="true"
      />
      <MobileSidebar $showMobileSidebar={showMobileSidebar} role="dialog" aria-modal="true" aria-label="Navigation menu">
      <SidebarTop>
          <Title>Menugic</Title>
          <CloseIcon onClick={onClickBurger} aria-label="Close menu" />
        </SidebarTop>
        <SidebarContent>
          <Tab $active={section === "Dashboard"} onClick={() => handlesection("Dashboard")}>
            <CateogoryIcon />
            <TabText>Dashboard</TabText>
          </Tab>
          <Tab $active={section === "Categories"} onClick={() => handlesection("Categories")}>
            <CateogoryIcon />
            <TabText>Categories</TabText>
          </Tab>
          <Tab $active={section === "Products"} onClick={() => handlesection("Products")}>
            <CateogoryIcon />
            <TabText>Products</TabText>
          </Tab>
          <Tab $active={section === "Settings"} onClick={() => handlesection("Settings")}>
            <CateogoryIcon />
            <TabText>Settings</TabText>
          </Tab>
          {!isTheme3Or4 && (
            <Tab $active={section === "Report"} onClick={() => handlesection("Report")}>
              <CateogoryIcon />
              <TabText>Report</TabText>
            </Tab>
          )}
          <Tab $active={section === "Feedbacks"} $disabled={!isTheme3Or4} onClick={() => handlesection("Feedbacks")}>
            <CateogoryIcon />
            <TabText>Feedbacks{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          <Tab
            $active={section === "QuestionsSuggestions"}
            $disabled={!isTheme3Or4}
            onClick={() => handlesection("QuestionsSuggestions")}
          >
            <CateogoryIcon />
            <TabText>Questions & Suggestions{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          <Tab $active={section === "Orders"} $disabled={!isTheme3Or4} onClick={() => handlesection("Orders")}>
            <CateogoryIcon />
            <TabText>Orders started{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          <Tab $active={section === "Customers"} $disabled={!isTheme3Or4} onClick={() => handlesection("Customers")}>
            <CateogoryIcon />
            <TabText>Customers{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          <Tab $active={section === "Reports"} $disabled={!isTheme3Or4} onClick={() => handlesection("Reports")}>
            <CateogoryIcon />
            <TabText>Reports{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          {isClinic && (
            <Tab $active={section === "Clinic"} onClick={() => handlesection("Clinic")}>
              <CateogoryIcon />
              <TabText>Clinic Management</TabText>
            </Tab>
          )}
          {engageTabs.map((t) => (
            <Tab key={t.key} $active={section === t.key} onClick={() => handlesection(t.key)}>
              <CateogoryIcon />
              <TabText>{t.label}</TabText>
            </Tab>
          ))}

        </SidebarContent>
        <SidebarBottom>
          <ProfileIcon />
          <Username>{userInformation?.username || "user"}</Username>

          {!embedded && (
          <LogoutMobile
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              deleteCookie("accessToken");
              deleteCookie("userInfo");
              navigate(ADMINSIGNIN);
            }}

            
          >
            Logout
          </LogoutMobile>)}
        </SidebarBottom>

      </MobileSidebar>
      <Sidebar>
        <SidebarTop>
          <Title>Menugic</Title>
        </SidebarTop>
        <SidebarContent>
          <Tab $active={section === "Dashboard"} onClick={() => setSection("Dashboard")}>
            <CateogoryIcon />
            <TabText>Dashboard</TabText>
          </Tab>
          <Tab $active={section === "Categories"} onClick={() => setSection("Categories")}>
            <CateogoryIcon />
            <TabText>Categories</TabText>
          </Tab>
          <Tab $active={section === "Products"} onClick={() => setSection("Products")}>
            <CateogoryIcon />
            <TabText>Products</TabText>
          </Tab>
          <Tab $active={section === "Settings"} onClick={() => setSection("Settings")}>
            <CateogoryIcon />
            <TabText>Settings</TabText>
          </Tab>
          {!isTheme3Or4 && (
            <Tab $active={section === "Report"} onClick={() => setSection("Report")}>
              <CateogoryIcon />
              <TabText>Report</TabText>
            </Tab>
          )}
          <Tab $active={section === "Feedbacks"} $disabled={!isTheme3Or4} onClick={() => !isTheme3Or4 ? null : setSection("Feedbacks")}>
            <CateogoryIcon />
            <TabText>Feedbacks{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          <Tab
            $active={section === "QuestionsSuggestions"}
            $disabled={!isTheme3Or4}
            onClick={() => !isTheme3Or4 ? null : setSection("QuestionsSuggestions")}
          >
            <CateogoryIcon />
            <TabText>Questions & Suggestions{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          <Tab $active={section === "Orders"} $disabled={!isTheme3Or4} onClick={() => !isTheme3Or4 ? null : setSection("Orders")}>
            <CateogoryIcon />
            <TabText>Orders started{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          <Tab $active={section === "Customers"} $disabled={!isTheme3Or4} onClick={() => !isTheme3Or4 ? null : setSection("Customers")}>
            <CateogoryIcon />
            <TabText>Customers{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          <Tab $active={section === "Reports"} $disabled={!isTheme3Or4} onClick={() => !isTheme3Or4 ? null : setSection("Reports")}>
            <CateogoryIcon />
            <TabText>Reports{!isTheme3Or4 && <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px" }}>(VIP package)</span>}</TabText>
          </Tab>
          {isClinic && (
            <Tab $active={section === "Clinic"} onClick={() => setSection("Clinic")}>
              <CateogoryIcon />
              <TabText>Clinic Management</TabText>
            </Tab>
          )}
          {engageTabs.map((t) => (
            <Tab key={t.key} $active={section === t.key} onClick={() => setSection(t.key)}>
              <CateogoryIcon />
              <TabText>{t.label}</TabText>
            </Tab>
          ))}
        </SidebarContent>
        <SidebarBottom>
          <ProfileIcon />
          <Username>{userInformation?.username || "user"}</Username>
        </SidebarBottom>
      </Sidebar>
      <Content>
        <Header>
          <Path>Admin / {sectionLabelMap[section] || section}</Path>
          {!embedded && (
          <Logout
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              deleteCookie("accessToken");
              deleteCookie("userInfo");
              navigate(ADMINSIGNIN);
            }}

            
          >
            Logout
          </Logout>)}


          <BurgerIcon onClick={onClickBurger} aria-label="Open menu" aria-expanded={showMobileSidebar}>
            <span />
          </BurgerIcon>
        </Header>
        {section == "Dashboard" && restaurantFeatures !== null && (
          isTheme3Or4 ? (
            <Suspense fallback={null}><Today setSection={setSection} /></Suspense>
          ) : (
            <Dashboard userInformation={userInformation} setSection={setSection} />
          )
        )}
        {section == "Products" && (
          <Products setProducts={setProducts} products={products} />
        )}
        {section == "Settings" && <Settings userInformation={userInformation} setSection={setSection} />}
        {section == "Categories" && <Categories setProducts={setProducts} />}
        {section == "Report" && <Report userInformation={userInformation}/>}
        {isRestrictedSection && !isTheme3Or4 && (
          <AccessNotice>
            <AccessNoticeTitle>Feature unavailable</AccessNoticeTitle>
            <AccessNoticeText>
              This section is available only for Theme 3 or 4 restaurants (VIP package). Please
              upgrade your package to enable {section === "Feedbacks" && "Feedbacks"}
              {section === "QuestionsSuggestions" && "Questions & Suggestions"}
              {section === "Orders" && "Orders started"}
              {section === "Customers" && "Customers"}
              {section === "RegisteredCustomers" && "Registered customers"}
              {section === "Analytics" && "Analytics"}
              {section === "Reports" && "Reports"}.
            </AccessNoticeText>
          </AccessNotice>
        )}
        {section == "Feedbacks" && isTheme3Or4 && (
          <>
            <ExportBar label="Export all feedback" path={`/feedback/${restaurantId}/export`} name="feedback" />
            <Feedbacks />
          </>
        )}
        {section == "QuestionsSuggestions" && isTheme3Or4 && (
          <ExportBar label="Export all messages" path="/threads/admin/export" name="messages" />
        )}
        {section == "QuestionsSuggestions" && isTheme3Or4 && (
          <QuestionsSuggestions />
        )}
        {section == "Orders" && isTheme3Or4 && <Orders />}
        {section == "Customers" && isTheme3Or4 && (
          <Customers
            onCampaign={restaurantFeatures && restaurantFeatures.campaigns === true ? (segment) => {
              try { sessionStorage.setItem("menugic_campaign_segment", segment); } catch (e) { /* ignore */ }
              setSection("Campaigns");
            } : undefined}
          />
        )}
        {section == "RegisteredCustomers" && isTheme3Or4 && <RegisteredCustomers />}
        {section == "Analytics" && isTheme3Or4 && <Analytics />}
        {section === "Reports" && isTheme3Or4 && (
          <Suspense fallback={null}><Reports /></Suspense>
        )}
        {engageTabs.some((t) => t.key === section) && (
          <Suspense fallback={<div style={{ padding: 24, color: "#999" }}>Loading…</div>}>
            <EngageSection section={section} features={restaurantFeatures || {}} />
          </Suspense>
        )}
        {section === "Clinic" && isClinic && restaurantId && (
          <Suspense fallback={<div style={{ padding: 24, color: "#999" }}>Loading clinic management...</div>}>
            <ClinicManager restaurantId={restaurantId} />
          </Suspense>
        )}

      </Content>
    </Container>
  );
}
