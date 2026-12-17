// interface ContextItem {
//     heading: string;
//     subheading?: string;
//     para: string;
//     para2: string
// }
import ContextData from '../../data/Context.json'
export default function Context() {

    return (
        <div className='w-full h-auto px-[50px] overflow-hidden'>
            {
                ContextData.context.map((e) => (
                    <div key={e.heading} className="w-full max-h-[500px] flex flex-rows gap-[40px] ">
                        <div className="text-black">
                            <h1 className="text-[20px]">{e.heading}</h1>
                            <hr className="text-yellow-500 w-[300px] my-[10px]" />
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
                    <div key={f.heading} className='mt-[20px] flex flex-col'>
                        <h1 className='text-[20px]'>{f.heading}</h1>
                        <hr className="text-yellow-500 w-[300px] my-[10px]" />
                        <p>{f.para}</p>
                    </div>
                ))
            }
        </div>
    )
}