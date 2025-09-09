import { CartModal, Footer, SideBar, TopMenu } from "@/components";


export default function ShopLayout({children}: Readonly<{children: React.ReactNode;}>) {
  return (
    <main className="min-h-screen">
      <TopMenu/>
      <SideBar/>
      <CartModal/>
      <div className="px-5 sm:px-10">
        {children}
      </div>
      <Footer/>
    </main>

  );
}
