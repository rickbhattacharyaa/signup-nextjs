export default function DashboardLayout({
  children,
  analytics,
  courses,
  earnings,
}) {
  return (
    <div className="p-6 space-y-6">

     
      <div className="text-3xl font-bold">
        {children}
      </div>

      
      <div className="grid grid-cols-2 gap-4">

    
        <div className="flex flex-col gap-4">
          <div className="border p-4 rounded-lg">{analytics}</div>
          <div className="border p-4 rounded-lg">{courses}</div>
        </div>

       
        <div className="border p-4 rounded-lg h-full">
          {earnings}
        </div>

      </div>
    </div>
  );
}