import BanarPage from "@/component/banar";
import Choosepage from "@/component/chose";
import NavberPage from "@/component/navbar";
import Image from "next/image";
import DocterPage from "./docter/page";
import ApoinmentPage from "@/component/apoinment";

export default function Home() {
  return (
    <div>
     
     <BanarPage></BanarPage>
     <DocterPage> </DocterPage>
     <Choosepage> </Choosepage>
     <ApoinmentPage> </ApoinmentPage>
    </div>
  );
}
