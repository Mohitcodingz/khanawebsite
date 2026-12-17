interface ContextItem {
    heading: string;
    subheading?: string;
    para: string;
    para2: string
}
const ContextData: ContextItem[] = [
    {
        "heading": "Kaziranga National Park",
        "subheading": "",
        "para": "Kaziranga Wildlife Sanctuary, one of the major wildlife reserves in Assam's eastern hills, is well-known for its natural beauty, dense forests, and peaceful views. It also supports the world's largest population of Indian one-horned rhinoceroses. Mary Curzon and her husband Lord Curzon established the park in 1908 under British government supervision to protect wildlife and provide habitat for endangered species, particularly the Indian one-horned rhino, as well as the Royal Bengal tiger, Asiatic wild water buffalo, and swamp deer.This 430-square-kilometer park was filled with 52% large elephant grass, 29% tropical forest, open meadows and woodlands, 11% short grasslands, and 4% wetlands and swampland, which is aquatic greenery, primarily water lilies and hyacinths. P.D. Stracey, a well-known forest conservationist, named it the Kaziranga Wildlife Sanctuary in 1950.",
        "para2": "The story behind this name is that he wanted to end hunting in the area and establish a reserve. With ongoing efforts, this area became a wildlife reserve, which the Indian and Assam governments now manage. This wildlife sanctuary protects over 1,823 species, including large mammals, 553 bird species, and 446 reptiles and butterflies. You can enjoy endless activities here, including jungle safaris, birdwatching, river dolphin watching, and enjoying the festivities while interacting with the local people. This wildlife destination is a must-try if you are coming to Northeast India. Whether you are a first-time traveler, nature lover, or wildlife enthusiast seeking excitement and adventure on your next trip. Let us help you book your Kaziranga safari and staycation with our specially curated Kaziranga tour packages. Everything will be taken care of, from the permit to the staycation, so you won't have to worry. With us, Kaziranga National Park booking is just a step away!"

    }
]
export default function Context() {

    return (
        <>
            {
                ContextData.map((e) => (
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