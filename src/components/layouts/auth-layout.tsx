const AuthLayout = ({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) => {
  return (
    <>
      <div className="h-screen w-full grid md:grid-cols-12">
        <img
          className="w-full h-full max-md:hidden col-span-6 lg:col-span-7 xl:col-span-8 object-cover object-center"
          src="/images/login.png"
          alt="login img"
        />
        <div className="h-full w-full col-span-6 lg:col-span-5 xl:col-span-4 flex items-center px-6 xl:px-20">
          <div className="w-full">
            <img className="max-w-42.75" src="/images/logo.png" alt="logo" />
            <h2 className="text-foreground font-semibold text-3xl leading-1.2 mt-4 mb-3">
              {title}
            </h2>
            {children}
          </div>
        </div>
      </div>
    </>
  )
}

export default AuthLayout
