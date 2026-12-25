// interface ContextItem {
//     heading: string;
//     subheading?: string;
//     para: string;
//     para2: string
// }
import ContextData from '../../data/Context.json'
export default function Context() {

    return (
        <div className='w-full h-auto  overflow-hidden'>
            {
                ContextData.context.map((e) => (
                    <div key={e.heading} className="w-full px-4 sm:px-8 lg:px-[150px] py-5 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10">
                        <div className="text-black w-full">
                            <h1 className="text-[20px]">{e.heading}</h1>
                            <hr className="text-yellow-500 w-full max-w-[300px] my-[10px]" />
                            {e.subheading && <p className="text-sm">{e.subheading}</p>}
                            <div className="text-black">{e.para}</div>
                        </div>
                        {/* History of */}
                        <div>
                            <h2>{e.para2}</h2>
                        </div>
                    </div>
                ))
            }
            {
                ContextData.History.map((f) => (
                    <div key={f.heading} className='mt-5 py-8 sm:py-[50px] px-4 sm:px-8 lg:px-[150px] flex flex-col'>
                        <h1 className='text-[20px]'>{f.heading}</h1>
                        <hr className="text-yellow-500 w-full max-w-[300px] my-[10px]" />
                        <p>{f.para}</p>
                    </div>
                ))
            }
            {
                ContextData.Located.map((g) => (
                    <div key={g.id} className="w-full px-4 sm:px-8 lg:px-[150px] py-5 overflow-x-auto">
                        <table className="w-full min-w-[520px] border-collapse border border-gray-300 text-left text-black">
                            <thead className="bg-[#EEF0CF]"
                            >
                                <tr>
                                    {g.tableheads.map((head, index) => (
                                        <th key={index} className="border border-gray-300 px-4 py-3 font-medium">
                                            {head}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    {g.Input1.map((cell, index) => (
                                        <td key={index} className="border border-gray-300 px-4 py-3 align-top">
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    {g.Input2.map((cell, index) => (
                                        <td key={index} className="border border-gray-300 px-4 py-3 align-top">
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            </tbody>
                        </table>
                    </div>
                ))
            }
        </div>
    )
}