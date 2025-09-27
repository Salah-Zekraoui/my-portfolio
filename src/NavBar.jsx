import { motion } from "framer-motion";
function NavItem({ text, href, IsButton, variants, custom, initial, animate }) {
    const handleClick = (e) => {
        if (e.target.tagName !== "A") {
            window.location.hash = href;
        }
    };
    return (
        <motion.li
            whileHover={{ scale: 1.08, backgroundColor: IsButton ? "#18BC9C" : "#27272a" }}
            whileTap={{ scale: 0.95 }}
            className={`cursor-pointer ${IsButton ? "border-2 border-[#18BC9C] rounded-xl p-1 ml-1.5 sm:p-1.5" : "-mx-1 p-1.5 rounded"}`}
            style={!IsButton ? { backgroundColor: "transparent" } : {}}
            variants={variants}
            custom={custom}
            initial={initial}
            animate={animate}
            onClick={handleClick}
        >
            <a href={href} className="block w-full h-full">{text}</a>
        </motion.li>
    );
}
function NavBar() {
    const liVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.12, type: "spring", stiffness: 80 }
        })
    };
    const navItems = [
        { text: "home", href: "#home" },
        { text: "about", href: "#about" },
        { text: "projects", href: "#project" },
        { text: "contact", href: "#contact", IsButton: true }
    ];
    return (
        <nav className="fixed w-full bg-black text-white h-12">
            <ul className="flex justify-end items-center h-full gap-3 lg:gap-5 md:gap-4 transition-all uppercase font-bold text-xs sm:text-[13px] lg:text-[14px] xl:text[15px] pr-3 p-2 font-Montserrat">
                {navItems.map((item, i) => (
                    <NavItem
                        key={item.text}
                        text={item.text}
                        href={item.href}
                        IsButton={item.IsButton}
                        variants={liVariants}
                        custom={i}
                        initial="hidden"
                        animate="visible"
                    />
                ))}
            </ul>
        </nav>
    );
}
export default NavBar
