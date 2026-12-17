// interface ContextItem {
//     heading: string;
//     subheading?: string;
//     para: string;
//     para2: string
// }
import ContextData from '../../data/Context.json'
export default function Context() {

    return (
        <>
            {
                ContextData.context.map((e) => (
                    <div key={e.heading} className="w-auto max-h-[500px] flex flex-cols gap-[40px] mx-[50px]">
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
        </>
    )
}