import { socialImgs } from "../constants";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="flex items-center gap-2">
                    <img
                        className="size-6"
                        src="/images/favicon-64x64.webp"
                        alt=""
                        width={24}
                        height={24}
                    />
                    <p>Mohamed Nacer Adhoum</p>
                </div>
                <div className="socials">
                    {socialImgs.map((socialImg, index) => (
                        <a
                            key={index}
                            target="_blank"
                            rel="noopener noreferrer"
                            href={socialImg.link}
                            className="icon"
                            aria-label={socialImg.name}
                        >
                            <img
                                src={socialImg.imgPath}
                                alt=""
                                width={20}
                                height={20}
                            />
                        </a>
                    ))}
                </div>
                <div className="flex flex-col justify-center">
                    <p className="text-center md:text-end">
                        © {new Date().getFullYear()} Mohamed Nacer Adhoum. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
