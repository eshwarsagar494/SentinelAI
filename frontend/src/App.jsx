
import {
  ShieldAlert,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import axios from "axios";
import { useEffect, useState } from "react";
import Login from "./pages/Login";
const data = [
  { day: "Mon", attacks: 4 },
  { day: "Tue", attacks: 7 },
  { day: "Wed", attacks: 3 },
  { day: "Thu", attacks: 9 },
  { day: "Fri", attacks: 5 },
  { day: "Sat", attacks: 12 },
  { day: "Sun", attacks: 6 },
];
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [threats, setThreats] = useState([]);
  const addThreat = () => {

  axios
    .get("http://localhost:5000/add-threat")
    .then(() => {

      return axios.get("http://localhost:5000/threats");

    })
    .then((res) => {

      setThreats(res.data);

    })
    .catch((err) => {
      console.log(err);
    });
};
 useEffect(() => {
  axios
    .get("http://localhost:5000/threats")
    .then((res) => {
      setThreats(res.data);
    })
    .catch((err) => {
      console.log(err);
    });
}, []);
if (!isLoggedIn) {
  return <Login onLogin={() => setIsLoggedIn(true)} />;
}
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* Sidebar */}
      <div className="w-64 bg-slate-900 border-r border-cyan-500 p-6">
        <h1 className="text-3xl font-bold text-cyan-400 mb-10">
          SentinelAI
        </h1>

        <ul className="space-y-6 text-lg">
          <li className="hover:text-cyan-400 cursor-pointer">
            Dashboard
          </li>

          <li className="hover:text-cyan-400 cursor-pointer">
            Threats
          </li>

          <li className="hover:text-cyan-400 cursor-pointer">
            Devices
          </li>

          <li className="hover:text-cyan-400 cursor-pointer">
            Analytics
          </li>

          <li className="hover:text-cyan-400 cursor-pointer">
            Settings
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        <h1 className="text-5xl font-bold text-cyan-400">
          SentinelAI Dashboard
        </h1>

        <div className="flex justify-between items-center mt-2">

        <p className="text-slate-400">
          Real-time cybersecurity monitoring system
       </p>

       <p className="text-cyan-400 text-lg">
        {new Date().toLocaleString()}
       </p>
       <button
  onClick={() => setIsLoggedIn(false)}
  className="bg-red-500 hover:bg-red-400 px-4 py-2 rounded-lg font-bold text-white"
>
  Logout
</button>

      </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-6 mt-10">

          <div className="bg-slate-900 p-6 rounded-xl border border-cyan-500 hover:shadow-[0_0_25px_cyan] transition duration-300">           
            <div className="flex items-center gap-3">
              <ShieldAlert className="text-red-500" />
              <h2 className="text-xl">Threats Detected</h2>
            </div>
            <p className="text-5xl mt-4 text-red-500">12</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-cyan-500 hover:shadow-[0_0_25px_cyan] transition duration-300">
            <div className="flex items-center gap-3">
              <Monitor className="text-green-400" />
              <h2 className="text-xl">Active Devices</h2>
            </div>
            <p className="text-5xl mt-4 text-green-400">48</p>
          </div>

         <div className="bg-slate-900 p-6 rounded-xl border border-cyan-500 hover:shadow-[0_0_25px_cyan] transition duration-300">
            <div className="flex items-center gap-3">
             <ShieldCheck className="text-cyan-400" />
             <h2 className="text-xl">System Status</h2>
            </div>
            <p className="text-5xl mt-4 text-cyan-400">SAFE</p>
          </div>

        </div>

        {/* Threat Activity Table */}
        <div className="mt-12 bg-slate-900 p-6 rounded-xl border border-cyan-500">

          <div className="flex justify-between items-center mb-6">

  <h2 className="text-2xl font-bold text-cyan-400">
    Recent Threat Activity
  </h2>

  <button
    onClick={addThreat}
    className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg font-bold"
  >
    Add Threat
  </button>

</div>
          
          

          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="p-3">IP Address</th>
                <th className="p-3">Threat Type</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

          <tbody>

           {threats.map((threat, index) => (
             <tr key={index} className="border-b border-slate-800">

               <td className="p-3">
                 {threat.ipAddress}
               </td>

              <td className="p-3">
               {threat.threatType}
              </td>

              <td className="p-3 text-red-500">
                {threat.severity}
              </td>

              <td className="p-3 text-green-400">
                {threat.status}
              </td>

           </tr>
         ))}

          </tbody>

          </table>

        </div>
        {/* Attack Analytics Chart */}

<div className="mt-12 bg-slate-900 p-6 rounded-xl border border-cyan-500">

  <h2 className="text-2xl font-bold mb-6 text-cyan-400">
    Weekly Attack Analytics
  </h2>

  <div className="h-80">

    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>

        <XAxis dataKey="day" stroke="#06b6d4" />
        <YAxis stroke="#06b6d4" />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="attacks"
          stroke="#06b6d4"
          strokeWidth={3}
        />

      </LineChart>
    </ResponsiveContainer>

  </div>

</div>
{/* Live Alerts */}

<div className="mt-12 bg-slate-900 p-6 rounded-xl border border-red-500">

  <h2 className="text-2xl font-bold mb-6 text-red-500">
    Live Security Alerts
  </h2>

  <div className="space-y-4">

    <div className="bg-red-950 border border-red-500 p-4 rounded-lg">
      🚨 Multiple failed login attempts detected
    </div>

    <div className="bg-yellow-950 border border-yellow-500 p-4 rounded-lg">
      ⚠ Suspicious IP activity from 192.168.1.12
    </div>

    <div className="bg-cyan-950 border border-cyan-500 p-4 rounded-lg">
      🛡 Firewall successfully blocked DDoS attempt
    </div>

  </div>

</div>

      </div>

    </div>
  );
}

export default App;