// import Button from "./Button";
import Form from "./Form";
import heroImg from "../assets/imgs/heroImg.png";
import heroMainImg from "../assets/imgs/home-hero-main.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
export default function Header() {
  return (
    <header className="w-full bg-[#17332D] text-primary font-inter pt-15 sm:pb-15 lg:pb-0 flex flex-col ">
      <div
        id="headerContent"
        className="flex flex-col items-center standard-container max-w-100"
      >
        <h1 className="text-white text-[42px]/[44px] text-center pb-6">
          Spending made smarter
        </h1>
        <p className="text-[rgba(255,255,255,0.8)]">
          Easy-to-use cards, spend limits, approval flows, vendor payments, and
          more — plus an average savings of 5%
        </p>
        <div className="my-6 text-sm text-white flex items-center gap-4 flex-col md:flex-row">
          <div className="bg-[#2F4842] rounded-full flex items-center gap-2 p-2">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_1_93)">
                <mask
                  id="mask0_1_93"
                  className="mask-type-luminance"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="24"
                  height="24"
                >
                  <path d="M24 0H0V24H24V0Z" fill="white" />
                </mask>
                <g mask="url(#mask0_1_93)">
                  <path
                    d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z"
                    fill="#FF492C"
                  />
                  <path
                    d="M17.1936 9.19201H15.144C15.1992 8.87041 15.3984 8.69041 15.8016 8.48641L16.1784 8.29441C16.8528 7.94881 17.2128 7.55761 17.2128 6.91921C17.2128 6.51841 17.0568 6.20161 16.7472 5.97361C16.4376 5.74561 16.0728 5.63281 15.6456 5.63281C15.3151 5.62892 14.9907 5.7215 14.712 5.89921C14.4312 6.07201 14.2224 6.29521 14.0928 6.57361L14.6856 7.16881C14.916 6.70321 15.2496 6.47521 15.6888 6.47521C16.0608 6.47521 16.2888 6.66721 16.2888 6.93361C16.2888 7.15681 16.1784 7.34161 15.7512 7.55761L15.5088 7.67521C14.9832 7.94161 14.6184 8.24641 14.4072 8.59201C14.196 8.93761 14.0928 9.37201 14.0928 9.89761V10.0416H17.1936V9.19201ZM16.92 11.0208H13.5264L11.8296 13.9584H15.2232L16.92 16.8984L18.6168 13.9584L16.92 11.0208Z"
                    fill="white"
                  />
                  <path
                    d="M12.1224 15.9192C9.96243 15.9192 8.20323 14.16 8.20323 12C8.20323 9.83999 9.96243 8.08079 12.1224 8.08079L13.464 5.27519C13.0222 5.18734 12.5729 5.14313 12.1224 5.14319C8.33524 5.14319 5.26562 8.21279 5.26562 12C5.26562 15.7872 8.33524 18.8568 12.1224 18.8568C13.5738 18.8595 14.988 18.3987 16.1592 17.5416L14.676 14.9688C13.9664 15.5818 13.0601 15.9191 12.1224 15.9192Z"
                    fill="white"
                  />
                </g>
              </g>
              <defs>
                <clipPath id="clip0_1_93">
                  <rect width="24" height="24" fill="white" />
                </clipPath>
              </defs>
            </svg>
            <span className="text-sm">4.8 stars</span>
            <span className="text-[13.23px] text-white/60">1,900+ reviews</span>
          </div>
          <div id="heroLink">
            Why Ramp
            <FontAwesomeIcon icon={faAngleRight} />
          </div>
        </div>
        <Form />
        <p className="w-[30ch] mt-2 font-inter-light text-center text-[12px] text-[rgba(255,255,255,0.6)]">
          No personal credit checks or founder guarantee.
        </p>
      </div>
      <img src={heroImg} alt="" className="mt-15 ml-auto sm:hidden" />
      <div
        id="heroDeskTopImgs"
        className="w-full pt-15  hidden gap-6 sm:flex xl:justify-center xl:items-center"
      >
        <div className="svgBg h-80 bg-[#eeeeee] xl:flex items-center rounded-lg hidden">
          <svg
            width="320"
            height="175"
            viewBox="0 0 320 175"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
          >
            <mask
              id="mask0_1_118"
              className="mask-type-luminance"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="320"
              height="175"
            >
              <path d="M319.99 0H0.0100708V174.38H319.99V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_1_118)">
              <path
                d="M303.149 56.3139V118.066C303.149 122.714 299.376 126.487 294.728 126.487H25.2717C20.6244 126.487 16.8511 122.714 16.8511 118.066V56.3139C16.8511 51.6665 20.6244 47.8931 25.2717 47.8931H294.728C299.376 47.8931 303.149 51.6665 303.149 56.3139Z"
                fill="#FDFDFC"
              />
              <path
                d="M81.4085 67.5416V106.838C81.4085 109.937 78.893 112.452 75.7948 112.452H36.499C33.4008 112.452 30.8853 109.937 30.8853 106.838V67.5416C30.8853 64.4433 33.4008 61.9277 36.499 61.9277H75.7948C78.893 61.9277 81.4085 64.4433 81.4085 67.5416Z"
                fill="#F7F5E6"
              />
              <rect
                x="46.1114"
                y="74.929"
                width="20.0793"
                height="24.8656"
                fill="url(#pattern0_1_118)"
              />
              <path
                d="M108.045 79.9203V70.5946H105.954V79.9203C105.954 82.0535 104.891 83.8148 102.491 83.8148C100.074 83.8148 98.9863 82.0535 98.9863 79.9203V70.5946H96.8987V79.9203C96.8987 83.078 98.639 85.5761 102.491 85.5761C106.326 85.5761 108.045 83.057 108.045 79.9203Z"
                fill="#1C1B17"
              />
              <path
                d="M110.736 85.2288H112.827V79.4923H115.613C118.546 79.4923 120.756 77.5836 120.756 75.0224C120.756 72.4822 118.707 70.5946 115.735 70.5946H110.736V85.2288ZM115.409 77.7485H112.827V72.3384H115.532C117.581 72.3384 118.686 73.3418 118.686 75.0434C118.686 76.7451 117.479 77.7485 115.409 77.7485Z"
                fill="#1C1B17"
              />
              <path
                d="M123.872 80.6571H121.781C121.844 84.0183 124.282 85.5761 127.479 85.5761C130.121 85.5761 132.664 84.285 132.664 81.2957C132.664 78.1801 130.163 77.6257 127.724 76.9275C125.798 76.3767 124.405 75.8013 124.405 74.3663C124.405 72.6471 125.717 71.991 127.293 71.991C129.159 71.991 130.082 72.8927 130.349 74.6961H132.44C132.191 71.7033 130.247 70.2473 127.314 70.2473C124.651 70.2473 122.272 71.6401 122.335 74.468C122.395 77.2573 124.833 77.9941 127.254 78.7134C129.117 79.2642 130.594 79.594 130.594 81.3343C130.594 83.057 129.18 83.8359 127.479 83.8359C125.409 83.8359 123.952 82.7903 123.872 80.6571Z"
                fill="#1C1B17"
              />
              <path
                d="M244.746 77.3311V79.6081C242.49 79.9133 240.665 81.2887 240.728 83.7657C240.788 86.555 243.226 87.2918 245.647 88.0111C247.51 88.5619 248.987 88.8917 248.987 90.632C248.987 92.3547 247.573 93.1336 245.872 93.1336C243.802 93.1336 242.346 92.088 242.265 89.9548H240.174C240.237 92.909 242.121 94.4633 244.746 94.8142V97.1298H246.71V94.8352C249.026 94.5896 251.057 93.2564 251.057 90.5934C251.057 87.4778 248.556 86.9234 246.117 86.2252C244.191 85.6744 242.798 85.099 242.798 83.664C242.798 81.9448 244.111 81.2887 245.686 81.2887C247.552 81.2887 248.475 82.1904 248.742 83.9938H250.833C250.605 81.3483 249.068 79.9133 246.71 79.6081V77.3311H244.746Z"
                fill="#1C1B17"
              />
              <path
                d="M253.346 83.7482H255.293L255.335 83.4605C255.496 82.3342 256.216 81.4922 257.71 81.4922C259.145 81.4922 260.026 82.2921 260.026 83.7061C260.026 85.0569 259.124 85.6744 257.672 85.7972C257.384 85.8182 257.117 85.8358 256.788 85.8358V87.6813H257.342C259.124 87.6813 260.745 88.3584 260.745 90.2636C260.745 91.8424 259.7 93.1335 257.774 93.1335C256.051 93.1335 254.925 92.2319 254.76 90.467V90.3267H252.711V90.5302C252.998 93.2142 254.781 94.772 257.752 94.772C260.847 94.772 262.71 92.909 262.71 90.3267C262.71 88.3374 261.808 87.2708 260.272 86.6568C261.422 85.9796 261.994 85.0569 261.994 83.4605C261.994 81.2676 260.377 79.7905 257.774 79.7905C255.047 79.7905 253.426 81.3904 253.346 83.7482Z"
                fill="#1C1B17"
              />
              <path
                d="M264.864 83.7482H266.811L266.853 83.4605C267.014 82.3342 267.734 81.4922 269.228 81.4922C270.663 81.4922 271.544 82.2921 271.544 83.7061C271.544 85.0569 270.642 85.6744 269.19 85.7972C268.902 85.8182 268.635 85.8358 268.306 85.8358V87.6813H268.86C270.642 87.6813 272.263 88.3584 272.263 90.2636C272.263 91.8424 271.218 93.1335 269.291 93.1335C267.569 93.1335 266.442 92.2319 266.278 90.467V90.3267H264.229V90.5302C264.516 93.2142 266.299 94.772 269.27 94.772C272.365 94.772 274.228 92.909 274.228 90.3267C274.228 88.3374 273.326 87.2708 271.79 86.6568C272.94 85.9796 273.512 85.0569 273.512 83.4605C273.512 81.2676 271.895 79.7905 269.291 79.7905C266.565 79.7905 264.944 81.3904 264.864 83.7482Z"
                fill="#1C1B17"
              />
              <path
                d="M281.546 94.5264V79.8923H279.929C279.455 82.0044 278.041 82.3342 276.076 82.3342V83.7868H279.578V94.5264H281.546Z"
                fill="#1C1B17"
              />
              <path
                d="M98.7618 99.6047L100.425 94.7524H100.47L102.151 99.6047H98.7618ZM97.211 103.776L98.3267 100.808H102.586L103.684 103.776H105.207L101.369 93.4332H99.5266L95.6883 103.776H97.211Z"
                fill="#5683D2"
              />
              <path
                d="M105.951 101.096C105.951 102.661 106.702 103.952 108.66 103.952C109.818 103.952 110.512 103.24 110.905 102.387V103.776H112.295V96.2856H110.905V99.91C110.905 101.85 109.975 102.762 108.891 102.762C107.877 102.762 107.355 102.184 107.355 100.906V96.2856H105.951V101.096Z"
                fill="#5683D2"
              />
              <path
                d="M115.484 101.559V97.4154H116.933V96.2856H115.484V93.9244L114.123 94.5489V96.2856H112.993V97.4154H114.123V101.675C114.123 102.892 114.747 103.79 116.267 103.776H116.961V102.647H116.442C115.832 102.647 115.484 102.254 115.484 101.559Z"
                fill="#5683D2"
              />
              <path
                d="M118.916 100.04C118.916 98.5171 119.888 97.2715 121.309 97.2715C122.741 97.2715 123.698 98.5171 123.698 100.04C123.698 101.545 122.741 102.79 121.309 102.79C119.888 102.79 118.916 101.545 118.916 100.04ZM121.309 103.966C123.569 103.966 125.088 102.271 125.088 100.04C125.088 97.7943 123.569 96.1137 121.309 96.1137C119.05 96.1137 117.527 97.7943 117.527 100.04C117.527 102.271 119.05 103.966 121.309 103.966Z"
                fill="#5683D2"
              />
              <path
                d="M126.365 99.4293V100.591H131.073V99.4293H126.365Z"
                fill="#5683D2"
              />
              <path
                d="M139.5 101.443H138.11C137.791 102.327 137.17 102.805 136.124 102.805C134.633 102.805 133.693 101.605 133.693 100.04C133.693 98.4609 134.633 97.2435 136.124 97.2435C137.286 97.2435 137.805 97.8645 138.065 98.5627H139.457C139.138 97.1557 138.051 96.1137 136.152 96.1137C133.851 96.1137 132.286 97.7487 132.286 100.04C132.286 102.327 133.851 103.966 136.152 103.966C137.966 103.966 139.11 103.054 139.5 101.443Z"
                fill="#5683D2"
              />
              <path
                d="M141.616 100.04C141.616 98.5171 142.588 97.2715 144.009 97.2715C145.44 97.2715 146.398 98.5171 146.398 100.04C146.398 101.545 145.44 102.79 144.009 102.79C142.588 102.79 141.616 101.545 141.616 100.04ZM144.009 103.966C146.268 103.966 147.787 102.271 147.787 100.04C147.787 97.7943 146.268 96.1137 144.009 96.1137C141.749 96.1137 140.227 97.7943 140.227 100.04C140.227 102.271 141.749 103.966 144.009 103.966Z"
                fill="#5683D2"
              />
              <path
                d="M149.833 100.008C149.833 98.4293 150.657 97.2715 152.149 97.2715C153.727 97.2715 154.482 98.5767 154.482 100.008C154.482 101.457 153.741 102.776 152.149 102.776C150.612 102.776 149.833 101.591 149.833 100.008ZM151.861 96.1137C149.773 96.1137 148.426 97.6785 148.426 100.008C148.426 102.341 149.773 103.952 151.875 103.952C153.222 103.952 154.12 103.068 154.394 102.341H154.408V103.776H155.815V93.4332H154.408V97.7627H154.394C154.134 97.0119 153.222 96.1137 151.861 96.1137Z"
                fill="#5683D2"
              />
              <path
                d="M157.304 103.776H158.711V96.2856H157.304V103.776ZM158.827 94.9243V93.4332H157.333V94.9243H158.827Z"
                fill="#5683D2"
              />
              <path
                d="M160.34 103.776H161.747V100.156C161.747 98.2118 162.673 97.2996 163.743 97.2996C164.774 97.2996 165.294 97.8645 165.294 99.1556V103.776H166.687V98.9662C166.687 97.3873 165.946 96.1137 163.978 96.1137C162.817 96.1137 162.136 96.8084 161.733 97.6785V96.2856H160.34V103.776Z"
                fill="#5683D2"
              />
              <path
                d="M169.066 99.9942C169.066 98.5627 169.831 97.2715 171.381 97.2715C172.946 97.2715 173.701 98.8363 173.701 99.9942C173.701 101.155 173.164 102.734 171.381 102.734C169.789 102.734 169.066 101.429 169.066 99.9942ZM173.627 96.2856V97.6189H173.613C173.353 96.9101 172.571 96.1137 171.136 96.1137C169.02 96.1137 167.659 97.7347 167.659 99.9801C167.659 102.254 169.02 103.906 171.15 103.906C172.585 103.906 173.308 103.197 173.613 102.313H173.627V103.212C173.627 104.832 172.701 105.471 171.511 105.471C170.367 105.471 169.571 105.11 169.413 104.082H168.02C168.196 105.675 169.631 106.629 171.525 106.629C173.395 106.629 175.048 105.443 175.048 103.169V96.2856H173.627Z"
                fill="#5683D2"
              />
              <path
                d="M176.467 102.008V103.777H178.116V102.008H176.467Z"
                fill="#5683D2"
              />
              <path
                d="M179.617 102.008V103.777H181.266V102.008H179.617Z"
                fill="#5683D2"
              />
              <path
                d="M182.767 102.008V103.777H184.416V102.008H182.767Z"
                fill="#5683D2"
              />
            </g>
            <defs>
              <pattern
                id="pattern0_1_118"
                patternContentUnits="objectBoundingBox"
                width="1"
                height="1"
              >
                <use
                  xlinkHref="#image0_1_118"
                  transform="scale(0.00581395 0.00469484)"
                />
              </pattern>
              <image
                id="image0_1_118"
                width="172"
                height="213"
                preserveAspectRatio="none"
                xlinkHref="data:image/png;base64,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"
              />
            </defs>
          </svg>
        </div>
        <img
          src={heroMainImg}
          alt=""
          className="hidden h-80 m-auto w-150 sm:block xl:m-0"
        />
        <svg
          className="rounded-lg hidden xl:block"
          width="320"
          height="317"
          viewBox="0 0 320 317"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <mask
            id="mask0_1_350"
            className="mask-type-luminance"
            maskUnits="userSpaceOnUse"
            x="0"
            y="-3"
            width="320"
            height="320"
          >
            <path d="M320 -3H0V317H320V-3Z" fill="white" />
          </mask>
          <g mask="url(#mask0_1_350)">
            <path d="M320 -3V317H0V-3H320Z" fill="#EFEFEF" />
            <mask
              id="mask1_1_350"
              className="mask-type-luminance"
              maskUnits="userSpaceOnUse"
              x="78"
              y="50"
              width="164"
              height="214"
            >
              <path
                d="M78.8456 50.3333H241.302V263.667H78.8456V50.3333Z"
                fill="white"
              />
            </mask>
            <g mask="url(#mask1_1_350)">
              <path
                d="M241.242 58.7544V255.246C241.242 259.893 237.468 263.667 232.821 263.667H87.3267C82.6791 263.667 78.9056 259.893 78.9056 255.246V58.7544C78.9056 54.1068 82.6791 50.3333 87.3267 50.3333H232.821C237.468 50.3333 241.242 54.1068 241.242 58.7544Z"
                fill="#FDFDFC"
              />
              <mask
                id="mask2_1_350"
                className="mask-type-luminance"
                maskUnits="userSpaceOnUse"
                x="90"
                y="61"
                width="141"
                height="46"
              >
                <path
                  d="M90.1474 61.2105H230.147V106.825H90.1474V61.2105Z"
                  fill="white"
                />
              </mask>
              <g mask="url(#mask2_1_350)">
                <path
                  d="M90.8176 69.8179H91.5614V67.4705H93.2C93.4948 67.4705 93.7123 67.5021 93.8491 67.5722C94.0913 67.6915 94.2176 67.9337 94.2351 68.2915L94.2807 69.2038C94.2913 69.4179 94.3018 69.5617 94.3193 69.6354C94.3334 69.7091 94.3509 69.7722 94.379 69.8179H95.2877V69.6951C95.172 69.6459 95.0913 69.5337 95.0491 69.3582C95.0211 69.2565 95.0035 69.1021 94.9965 68.8951L94.9684 68.1582C94.9579 67.8424 94.8983 67.6108 94.7895 67.4705C94.6807 67.3301 94.5193 67.2144 94.3053 67.1266C94.5509 67.0003 94.7404 66.8319 94.8737 66.6249C95.0105 66.4144 95.0772 66.1477 95.0772 65.8179C95.0772 65.1898 94.8246 64.7582 94.3193 64.5266C94.0562 64.4038 93.7158 64.3442 93.3053 64.3442H90.8176V69.8179ZM91.5614 66.8529V64.9793H93.3228C93.5684 64.9793 93.7649 65.0179 93.9123 65.0915C94.186 65.2354 94.3263 65.4986 94.3263 65.8915C94.3263 66.2529 94.2281 66.5021 94.0281 66.6424C93.8316 66.7828 93.5649 66.8529 93.2281 66.8529H91.5614Z"
                  fill="#757267"
                />
                <path
                  d="M96.1595 69.8179H96.9384V69.0038H96.1595V69.8179Z"
                  fill="#757267"
                />
                <path
                  d="M98.1271 69.8179H102.155V69.1652H98.8499V67.3091H101.853V66.6775H98.8499V65.0144H102.099V64.3442H98.1271V69.8179Z"
                  fill="#757267"
                />
                <path
                  d="M102.781 68.053C102.774 68.6425 102.96 69.1126 103.335 69.4565C103.711 69.8039 104.23 69.9793 104.893 69.9793C105.462 69.9793 105.963 69.8495 106.392 69.5863C106.823 69.3267 107.037 68.8916 107.037 68.2846C107.037 67.8003 106.869 67.4284 106.532 67.1723C106.335 67.0249 106.062 66.9091 105.7 66.8249L104.956 66.6495C104.458 66.5302 104.135 66.4319 103.995 66.3512C103.778 66.2284 103.669 66.0319 103.669 65.7618C103.669 65.5196 103.76 65.3056 103.942 65.1232C104.128 64.9372 104.427 64.846 104.848 64.846C105.367 64.846 105.735 64.9898 105.953 65.274C106.069 65.4319 106.146 65.6565 106.181 65.9512H106.876C106.876 65.3407 106.683 64.8986 106.29 64.6214C105.9 64.3442 105.427 64.2039 104.869 64.2039C104.262 64.2039 103.792 64.3618 103.462 64.6775C103.128 64.9933 102.963 65.3968 102.963 65.8916C102.963 66.3442 103.132 66.6846 103.469 66.9161C103.665 67.046 103.995 67.1653 104.465 67.2775L105.185 67.4425C105.574 67.5372 105.862 67.6425 106.044 67.7688C106.223 67.8951 106.314 68.1056 106.314 68.4039C106.314 68.8039 106.1 69.0775 105.676 69.2319C105.455 69.3126 105.213 69.3512 104.942 69.3512C104.346 69.3512 103.928 69.1723 103.69 68.8074C103.567 68.6144 103.497 68.3618 103.479 68.053H102.781Z"
                  fill="#757267"
                />
                <path
                  d="M107.474 64.3442V64.9968H109.319V69.8179H110.066V64.9968H111.912V64.3442H107.474Z"
                  fill="#757267"
                />
                <path
                  d="M111.972 69.8179H112.734L113.323 68.1793H115.491L116.046 69.8179H116.856L114.87 64.3442H114.032L111.972 69.8179ZM113.537 67.5758L114.421 65.1547L115.253 67.5758H113.537Z"
                  fill="#757267"
                />
                <path
                  d="M116.921 64.3442V64.9968H118.766V69.8179H119.514V64.9968H121.359V64.3442H116.921Z"
                  fill="#757267"
                />
                <path
                  d="M121.96 69.8179H125.988V69.1652H122.683V67.3091H125.686V66.6775H122.683V65.0144H125.932V64.3442H121.96V69.8179Z"
                  fill="#757267"
                />
                <path
                  d="M125.02 64.3684V66.4947H125.321V64.6958H125.327L125.931 66.4947H126.271L126.875 64.6958H126.881V66.4947H127.179V64.3684H126.682L126.107 66.1403H126.104L125.517 64.3712L125.02 64.3684ZM123.151 64.3684V64.6245H123.801V66.4947H124.101V64.6245H124.748V64.3684H123.151Z"
                  fill="#747167"
                />
                <path
                  d="M90.1474 81.2105H230.295"
                  stroke="#DCDBD5"
                  stroke-width="0.350877"
                />
                <path
                  d="M113.604 92.7895H90.1474"
                  stroke="#EEEEEB"
                  stroke-width="2.13614"
                />
                <path
                  d="M122.226 98.4035H90.1474"
                  stroke="#EEEEEB"
                  stroke-width="2.13614"
                />
                <path
                  d="M227.528 92.3509H208.042"
                  stroke="#EEEEEB"
                  stroke-width="2.13614"
                />
                <path
                  d="M230.448 97.9649H208.042"
                  stroke="#EEEEEB"
                  stroke-width="2.13614"
                />
                <path
                  d="M224.102 103.579H208.042"
                  stroke="#EEEEEB"
                  stroke-width="2.13614"
                />
              </g>
              <mask
                id="mask3_1_350"
                className="mask-type-luminance"
                maskUnits="userSpaceOnUse"
                x="90"
                y="161"
                width="141"
                height="89"
              >
                <path
                  d="M90.1474 161.984H230.147V249.703H90.1474V161.984Z"
                  fill="white"
                />
              </mask>
              <g mask="url(#mask3_1_350)">
                <mask
                  id="mask4_1_350"
                  className="mask-type-luminance"
                  maskUnits="userSpaceOnUse"
                  x="90"
                  y="161"
                  width="141"
                  height="27"
                >
                  <path
                    d="M90.2211 161.993H230.221V187.607H90.2211V161.993Z"
                    fill="white"
                  />
                </mask>
                <g mask="url(#mask4_1_350)">
                  <path
                    d="M230.368 166.204V183.415C230.368 185.738 228.482 187.625 226.158 187.625H94.4318C92.108 187.625 90.2213 185.738 90.2213 183.415V166.204C90.2213 163.88 92.108 161.993 94.4318 161.993H226.158C228.482 161.993 230.368 163.88 230.368 166.204Z"
                    fill="#EEEEEB"
                  />
                  <path
                    d="M129.715 174.809H100.901"
                    stroke="#DCDBD5"
                    stroke-width="2.13614"
                  />
                  <path
                    d="M219.688 174.809H175.532"
                    stroke="#DCDBD5"
                    stroke-width="2.13614"
                  />
                </g>
                <mask
                  id="mask5_1_350"
                  className="mask-type-luminance"
                  maskUnits="userSpaceOnUse"
                  x="90"
                  y="191"
                  width="141"
                  height="59"
                >
                  <path
                    d="M90.2211 191.952H230.221V249.496H90.2211V191.952Z"
                    fill="white"
                  />
                </mask>
                <g mask="url(#mask5_1_350)">
                  <path
                    d="M230.368 196.163V245.414C230.368 247.737 228.482 249.624 226.158 249.624H94.4318C92.108 249.624 90.2213 247.737 90.2213 245.414V196.163C90.2213 193.839 92.108 191.952 94.4318 191.952H226.158C228.482 191.952 230.368 193.839 230.368 196.163Z"
                    fill="#EEEEEB"
                  />
                  <path
                    d="M146.848 204.768H100.901"
                    stroke="#DCDBD5"
                    stroke-width="2.13614"
                  />
                  <path
                    d="M219.688 215.448H100.901"
                    stroke="#DCDBD5"
                    stroke-width="2.13614"
                  />
                  <path
                    d="M219.688 226.128H100.901"
                    stroke="#DCDBD5"
                    stroke-width="2.13614"
                  />
                  <path
                    d="M219.688 236.808H100.901"
                    stroke="#DCDBD5"
                    stroke-width="2.13614"
                  />
                </g>
              </g>
              <path
                d="M91.2632 136.947H92.3649V128.894H91.2632V136.947Z"
                fill="#1C1B17"
              />
              <path
                d="M93.8911 136.947H94.877V133.869C94.877 133.487 94.9051 133.192 94.9542 132.985C95.0034 132.778 95.1086 132.578 95.2735 132.385C95.477 132.143 95.7156 131.982 95.9858 131.901C96.1367 131.855 96.3297 131.831 96.5613 131.831C97.0209 131.831 97.3402 132.013 97.5156 132.378C97.6209 132.599 97.6735 132.887 97.6735 133.245V136.947H98.677V133.182C98.677 132.589 98.5963 132.133 98.4385 131.817C98.1437 131.234 97.5823 130.943 96.7472 130.943C96.3683 130.943 96.0244 131.017 95.7121 131.168C95.3999 131.319 95.1086 131.564 94.8279 131.908V131.077H93.8911V136.947Z"
                fill="#1C1B17"
              />
              <path
                d="M99.3642 131.076L101.529 136.947H102.582L104.792 131.076H103.712L102.076 135.855L100.512 131.076H99.3642Z"
                fill="#1C1B17"
              />
              <path
                d="M107.876 130.905C107.038 130.905 106.368 131.196 105.873 131.782C105.375 132.364 105.126 133.15 105.126 134.136C105.126 135.055 105.361 135.789 105.834 136.336C106.305 136.884 106.943 137.154 107.743 137.154C108.708 137.154 109.417 136.845 109.873 136.231C110.329 135.613 110.561 134.831 110.561 133.884C110.561 132.905 110.301 132.164 109.782 131.662C109.262 131.157 108.627 130.905 107.876 130.905ZM107.838 136.305C107.248 136.305 106.817 136.098 106.547 135.68C106.276 135.266 106.14 134.743 106.14 134.119C106.14 133.47 106.276 132.915 106.547 132.455C106.817 131.996 107.252 131.764 107.848 131.764C108.519 131.764 108.992 132.034 109.269 132.575C109.441 132.919 109.529 133.364 109.529 133.912C109.529 134.519 109.41 135.07 109.168 135.564C108.929 136.059 108.484 136.305 107.838 136.305Z"
                fill="#1C1B17"
              />
              <path
                d="M111.658 130.01H112.662V128.894H111.658V130.01ZM111.658 136.947H112.662V131.101H111.658V136.947Z"
                fill="#1C1B17"
              />
              <path
                d="M116.308 130.905C115.532 130.905 114.894 131.192 114.392 131.764C113.894 132.34 113.641 133.143 113.641 134.171C113.641 135.013 113.869 135.715 114.325 136.277C114.785 136.838 115.395 137.115 116.164 137.115C116.848 137.115 117.409 136.936 117.848 136.578C118.287 136.217 118.56 135.648 118.669 134.87H117.711C117.62 135.301 117.451 135.645 117.213 135.894C116.974 136.143 116.648 136.266 116.241 136.266C115.708 136.266 115.315 136.066 115.066 135.666C114.82 135.262 114.694 134.768 114.694 134.182C114.694 133.596 114.781 133.105 114.957 132.708C115.227 132.094 115.676 131.789 116.308 131.789C116.767 131.789 117.101 131.908 117.311 132.147C117.518 132.385 117.651 132.687 117.711 133.048H118.669C118.585 132.262 118.336 131.708 117.922 131.389C117.504 131.066 116.967 130.905 116.308 130.905Z"
                fill="#1C1B17"
              />
              <path
                d="M120.29 133.543C120.308 133.038 120.469 132.62 120.774 132.294C121.076 131.968 121.455 131.803 121.904 131.803C122.532 131.803 122.978 132.041 123.248 132.519C123.392 132.771 123.483 133.115 123.525 133.543H120.29ZM121.967 130.943C121.146 130.943 120.48 131.238 119.971 131.827C119.462 132.413 119.209 133.182 119.209 134.122C119.209 135.08 119.462 135.824 119.967 136.357C120.473 136.891 121.087 137.154 121.813 137.154C122.111 137.154 122.378 137.126 122.613 137.066C123.051 136.964 123.42 136.768 123.718 136.477C123.897 136.308 124.055 136.091 124.202 135.824C124.346 135.561 124.43 135.319 124.455 135.105H123.487C123.413 135.364 123.294 135.596 123.122 135.792C122.82 136.136 122.409 136.305 121.901 136.305C121.353 136.305 120.946 136.126 120.687 135.764C120.423 135.403 120.287 134.922 120.269 134.326H124.539C124.539 133.733 124.508 133.301 124.451 133.031C124.385 132.638 124.255 132.291 124.059 131.996C123.855 131.687 123.56 131.431 123.171 131.238C122.781 131.041 122.381 130.943 121.967 130.943Z"
                fill="#1C1B17"
              />
              <path
                d="M128.879 131.076H128.086V131.88H128.879V135.768C128.879 136.143 128.963 136.452 129.128 136.687C129.293 136.922 129.605 137.041 130.065 137.041C130.209 137.041 130.339 137.031 130.461 137.017C130.584 137.003 130.703 136.978 130.816 136.947V136.164C130.742 136.171 130.679 136.178 130.623 136.182C130.57 136.182 130.518 136.185 130.472 136.185C130.293 136.185 130.163 136.164 130.086 136.126C129.949 136.055 129.879 135.919 129.879 135.712V131.88H130.816V131.076H129.879V129.434H128.879V131.076Z"
                fill="#1C1B17"
              />
              <path
                d="M134.04 130.905C133.201 130.905 132.531 131.196 132.036 131.782C131.538 132.364 131.289 133.15 131.289 134.136C131.289 135.055 131.524 135.789 131.998 136.336C132.468 136.884 133.107 137.154 133.907 137.154C134.872 137.154 135.58 136.845 136.036 136.231C136.493 135.613 136.724 134.831 136.724 133.884C136.724 132.905 136.465 132.164 135.945 131.662C135.426 131.157 134.791 130.905 134.04 130.905ZM134.001 136.305C133.412 136.305 132.98 136.098 132.71 135.68C132.44 135.266 132.303 134.743 132.303 134.119C132.303 133.47 132.44 132.915 132.71 132.455C132.98 131.996 133.415 131.764 134.012 131.764C134.682 131.764 135.156 132.034 135.433 132.575C135.605 132.919 135.693 133.364 135.693 133.912C135.693 134.519 135.573 135.07 135.331 135.564C135.093 136.059 134.647 136.305 134.001 136.305Z"
                fill="#1C1B17"
              />
              <path
                d="M138.019 131.076H137.226V131.88H138.019V135.768C138.019 136.143 138.103 136.452 138.268 136.687C138.433 136.922 138.745 137.041 139.205 137.041C139.348 137.041 139.478 137.031 139.601 137.017C139.724 137.003 139.843 136.978 139.955 136.947V136.164C139.882 136.171 139.819 136.178 139.762 136.182C139.71 136.182 139.657 136.185 139.612 136.185C139.433 136.185 139.303 136.164 139.226 136.126C139.089 136.055 139.019 135.919 139.019 135.712V131.88H139.955V131.076H139.019V129.434H138.019V131.076Z"
                fill="#1C1B17"
              />
              <path
                d="M142.404 133.589C141.85 133.659 141.404 133.845 141.064 134.143C140.727 134.441 140.555 134.866 140.555 135.41C140.555 135.905 140.727 136.319 141.074 136.648C141.418 136.978 141.864 137.143 142.408 137.143C142.86 137.143 143.278 137.048 143.653 136.852C144.029 136.659 144.32 136.431 144.52 136.168C144.552 136.403 144.608 136.582 144.688 136.712C144.843 136.954 145.088 137.073 145.429 137.073C145.569 137.073 145.678 137.066 145.759 137.055C145.839 137.045 145.955 137.017 146.109 136.975V136.245C146.046 136.255 145.99 136.262 145.934 136.269C145.878 136.276 145.829 136.276 145.787 136.276C145.65 136.276 145.562 136.248 145.52 136.185C145.478 136.122 145.457 136.041 145.457 135.94V132.554C145.457 131.999 145.243 131.589 144.815 131.326C144.387 131.062 143.825 130.933 143.134 130.933C142.541 130.933 142.018 131.073 141.566 131.357C141.116 131.641 140.881 132.147 140.864 132.873H141.783C141.822 132.568 141.899 132.34 142.018 132.185C142.232 131.905 142.597 131.764 143.113 131.764C143.559 131.764 143.899 131.841 144.138 131.996C144.38 132.147 144.499 132.392 144.499 132.729C144.499 132.894 144.474 133.02 144.432 133.108C144.355 133.269 144.204 133.364 143.976 133.392L142.404 133.589ZM141.587 135.385C141.587 135.01 141.738 134.736 142.043 134.564C142.225 134.462 142.492 134.389 142.85 134.343L143.446 134.266C143.629 134.241 143.815 134.206 144.004 134.154C144.194 134.105 144.348 134.038 144.471 133.964V134.757C144.471 135.361 144.197 135.799 143.646 136.066C143.324 136.224 142.987 136.305 142.639 136.305C142.355 136.305 142.106 136.224 141.899 136.059C141.692 135.894 141.587 135.669 141.587 135.385Z"
                fill="#1C1B17"
              />
              <path
                d="M146.99 136.947H147.976V128.894H146.99V136.947Z"
                fill="#1C1B17"
              />
              <path
                d="M185.723 131.15C185.723 131.775 185.912 132.259 186.288 132.61C186.667 132.961 187.253 133.21 188.046 133.361V136.35C187.428 136.298 187.004 136.066 186.775 135.652C186.649 135.424 186.568 135.055 186.54 134.557H185.568C185.568 135.185 185.674 135.683 185.881 136.052C186.26 136.736 186.982 137.112 188.046 137.182V138.245H188.568V137.182C189.228 137.108 189.733 136.961 190.084 136.733C190.719 136.322 191.035 135.634 191.035 134.659C191.035 133.989 190.789 133.48 190.295 133.136C189.989 132.929 189.414 132.705 188.568 132.466V129.796C189.07 129.817 189.439 130.01 189.67 130.378C189.793 130.578 189.87 130.82 189.895 131.098H190.853C190.835 130.476 190.632 129.978 190.242 129.603C189.853 129.224 189.295 129.01 188.568 128.957V128.241H188.046V128.971C187.312 128.978 186.74 129.203 186.333 129.648C185.926 130.094 185.723 130.596 185.723 131.15ZM186.709 131.087C186.709 130.785 186.811 130.498 187.014 130.224C187.221 129.95 187.565 129.806 188.046 129.785V132.364C187.639 132.283 187.312 132.14 187.07 131.936C186.828 131.733 186.709 131.448 186.709 131.087ZM188.568 136.378V133.494C189.025 133.617 189.351 133.75 189.544 133.887C189.881 134.126 190.049 134.473 190.049 134.929C190.049 135.217 189.986 135.473 189.86 135.691C189.625 136.119 189.193 136.347 188.568 136.378Z"
                fill="#1C1B17"
              />
              <path
                d="M191.701 136.947H197.091V136.013H192.803C192.898 135.627 193.129 135.273 193.494 134.957C193.698 134.778 193.978 134.589 194.34 134.392L195.091 133.975C195.75 133.606 196.21 133.291 196.466 133.031C196.908 132.585 197.129 132.048 197.129 131.42C197.129 130.824 196.922 130.283 196.508 129.796C196.091 129.312 195.435 129.069 194.536 129.069C193.452 129.069 192.698 129.448 192.27 130.21C192.031 130.641 191.905 131.196 191.894 131.88H192.898C192.912 131.392 192.989 131.013 193.126 130.736C193.385 130.224 193.856 129.968 194.529 129.968C194.985 129.968 195.354 130.101 195.628 130.371C195.901 130.641 196.038 131.003 196.038 131.462C196.038 131.852 195.887 132.203 195.589 132.505C195.399 132.701 195.066 132.933 194.596 133.206L193.543 133.817C192.838 134.224 192.364 134.68 192.122 135.182C191.877 135.683 191.736 136.269 191.701 136.947Z"
                fill="#1C1B17"
              />
              <path
                d="M197.894 129.227V130.22H202.237C201.683 130.852 201.157 131.603 200.659 132.473C199.809 133.957 199.262 135.448 199.013 136.947H200.104C200.273 136.143 200.409 135.561 200.515 135.199C200.68 134.634 200.922 134.013 201.237 133.329C201.56 132.627 201.929 131.971 202.35 131.364C202.767 130.757 203.104 130.333 203.353 130.087V129.227H197.894Z"
                fill="#1C1B17"
              />
              <path
                d="M204.549 138.613C204.981 138.536 205.283 138.333 205.458 138.006C205.633 137.676 205.721 137.294 205.721 136.859V135.75H204.549V136.947H205.146C205.153 136.971 205.156 136.996 205.16 137.017C205.16 137.034 205.163 137.059 205.163 137.084C205.163 137.238 205.135 137.399 205.079 137.564C204.977 137.876 204.802 138.055 204.549 138.098V138.613Z"
                fill="#1C1B17"
              />
              <path
                d="M209.647 136.262C209.009 136.262 208.56 135.89 208.296 135.147C208.125 134.662 208.037 134.02 208.037 133.22C208.037 132.154 208.17 131.35 208.44 130.803C208.71 130.259 209.135 129.985 209.717 129.985C210.353 129.985 210.777 130.273 210.998 130.848C211.216 131.424 211.328 132.157 211.328 133.048C211.328 134.283 211.174 135.129 210.872 135.582C210.567 136.034 210.16 136.262 209.647 136.262ZM209.661 129.094C208.532 129.094 207.749 129.69 207.317 130.883C207.089 131.522 206.974 132.287 206.974 133.182C206.974 134.333 207.167 135.248 207.549 135.933C208.009 136.75 208.71 137.161 209.654 137.161C210.7 137.161 211.454 136.659 211.914 135.659C212.23 134.961 212.391 134.076 212.391 133.01C212.391 131.883 212.216 130.999 211.865 130.35C211.412 129.515 210.675 129.094 209.661 129.094Z"
                fill="#1C1B17"
              />
              <path
                d="M215.78 136.262C215.141 136.262 214.692 135.89 214.429 135.147C214.257 134.662 214.17 134.02 214.17 133.22C214.17 132.154 214.303 131.35 214.573 130.803C214.843 130.259 215.268 129.985 215.85 129.985C216.485 129.985 216.91 130.273 217.131 130.848C217.348 131.424 217.461 132.157 217.461 133.048C217.461 134.283 217.306 135.129 217.005 135.582C216.699 136.034 216.292 136.262 215.78 136.262ZM215.794 129.094C214.664 129.094 213.882 129.69 213.45 130.883C213.222 131.522 213.106 132.287 213.106 133.182C213.106 134.333 213.299 135.248 213.682 135.933C214.141 136.75 214.843 137.161 215.787 137.161C216.833 137.161 217.587 136.659 218.047 135.659C218.363 134.961 218.524 134.076 218.524 133.01C218.524 131.883 218.348 130.999 217.998 130.35C217.545 129.515 216.808 129.094 215.794 129.094Z"
                fill="#1C1B17"
              />
              <path
                d="M221.913 136.262C221.274 136.262 220.825 135.89 220.562 135.147C220.39 134.662 220.302 134.02 220.302 133.22C220.302 132.154 220.436 131.35 220.706 130.803C220.976 130.259 221.401 129.985 221.983 129.985C222.618 129.985 223.043 130.273 223.264 130.848C223.481 131.424 223.594 132.157 223.594 133.048C223.594 134.283 223.439 135.129 223.137 135.582C222.832 136.034 222.425 136.262 221.913 136.262ZM221.927 129.094C220.797 129.094 220.015 129.69 219.583 130.883C219.355 131.522 219.239 132.287 219.239 133.182C219.239 134.333 219.432 135.248 219.815 135.933C220.274 136.75 220.976 137.161 221.92 137.161C222.966 137.161 223.72 136.659 224.18 135.659C224.495 134.961 224.657 134.076 224.657 133.01C224.657 131.883 224.481 130.999 224.13 130.35C223.678 129.515 222.941 129.094 221.927 129.094Z"
                fill="#1C1B17"
              />
            </g>
            <g opacity="0.2">
              <path
                d="M241.228 58.7544V255.246C241.228 259.893 237.455 263.667 232.807 263.667H87.193C82.5454 263.667 78.7719 259.893 78.7719 255.246V58.7544C78.7719 54.1068 82.5454 50.3333 87.193 50.3333H232.807C237.455 50.3333 241.228 54.1068 241.228 58.7544Z"
                fill="#5582D2"
              />
            </g>
            <path
              d="M135.439 43.3158V62.9649C135.439 66.0633 132.923 68.579 129.825 68.579H47.7193C44.6209 68.579 42.1053 66.0633 42.1053 62.9649V43.3158C42.1053 40.2174 44.6209 37.7018 47.7193 37.7018H129.825C132.923 37.7018 135.439 40.2174 135.439 43.3158Z"
              fill="#FDFDFC"
            />
            <mask
              id="mask6_1_350"
              className="mask-type-luminance"
              maskUnits="userSpaceOnUse"
              x="50"
              y="46"
              width="15"
              height="15"
            >
              <path
                d="M50.9123 46.3635H64.9474V60.3986H50.9123V46.3635Z"
                fill="white"
              />
            </mask>
            <g mask="url(#mask6_1_350)">
              <path
                d="M55.6179 58.8596C56.341 59.1712 57.1119 59.327 57.9302 59.327C58.7547 59.327 59.5288 59.1712 60.2516 58.8596C60.9744 58.5481 61.6035 58.1235 62.1386 57.5853C62.6737 57.047 63.0972 56.4165 63.4095 55.6933C63.7217 54.9702 63.8779 54.1996 63.8779 53.381C63.8779 52.5561 63.7221 51.7821 63.4098 51.0589C63.0979 50.3358 62.674 49.7067 62.1389 49.1716C61.6038 48.6365 60.9747 48.213 60.2516 47.9011C59.5284 47.5891 58.754 47.433 57.9291 47.433C57.1109 47.433 56.3403 47.5891 55.6172 47.9014C54.894 48.2137 54.2639 48.6372 53.7256 49.1723C53.1874 49.7074 52.7628 50.3365 52.4512 51.0596C52.1396 51.7828 51.9839 52.5568 51.9839 53.3814C51.9839 54.1996 52.1396 54.9705 52.4512 55.6933C52.7628 56.4161 53.1877 57.0467 53.726 57.5849C54.2642 58.1231 54.8947 58.5481 55.6179 58.8596ZM61.2491 51.9344L57.0737 56.1098L54.5937 53.6203L55.3835 52.8274L57.0737 54.5175L60.4498 51.1414L61.2491 51.9344Z"
                fill="#5582D2"
              />
              <path
                d="M55.5662 58.9813C56.3051 59.2997 57.0928 59.459 57.929 59.459C58.772 59.459 59.5627 59.2997 60.3014 58.9813C61.0401 58.6629 61.6833 58.2288 62.2302 57.6788C62.777 57.1289 63.2099 56.4844 63.529 55.7455C63.8482 55.0065 64.0078 54.2189 64.0078 53.3823C64.0078 52.5391 63.8482 51.7482 63.5293 51.0089C63.2104 50.2697 62.7773 49.6268 62.2304 49.0802C61.6835 48.5336 61.0406 48.1005 60.3014 47.7816C59.5622 47.4627 58.771 47.3031 57.928 47.3031C57.0917 47.3031 56.3041 47.4627 55.5651 47.7818C54.8262 48.101 54.1817 48.5339 53.6318 49.0807C53.0819 49.6276 52.648 50.2707 52.3296 51.0097C52.0112 51.7487 51.8519 52.5396 51.8519 53.3826C51.8519 54.2189 52.0112 55.0065 52.3296 55.7452C52.648 56.4839 53.0821 57.1284 53.6323 57.6786C54.1825 58.2288 54.8272 58.6629 55.5662 58.9813Z"
                fill="#5683D2"
              />
              <path
                d="M61.3211 51.9036L57.0536 56.1712L54.5193 53.627L55.3264 52.8163L57.0536 54.5437L60.5043 51.093L61.3211 51.9036Z"
                fill="#FDFDFC"
              />
            </g>
            <path
              d="M72.1825 58.4881H73.5825V54.0635H76.6737C77.2281 54.0635 77.6351 54.1267 77.8947 54.253C78.3509 54.481 78.593 54.9337 78.6246 55.6074L78.7088 57.3302C78.7263 57.7302 78.7509 58.0039 78.779 58.1442C78.807 58.2846 78.8456 58.4003 78.8912 58.4881H80.607V58.2565C80.3895 58.1617 80.2421 57.9512 80.1579 57.6249C80.1053 57.4319 80.0737 57.1407 80.0597 56.7477L80.0105 55.3617C79.986 54.7617 79.8702 54.3302 79.6667 54.0635C79.4632 53.7968 79.1614 53.5793 78.7579 53.4179C79.2176 53.1793 79.5754 52.86 79.8281 52.467C80.0842 52.074 80.214 51.5688 80.214 50.9512C80.214 49.7653 79.7369 48.9547 78.786 48.5126C78.2842 48.2846 77.6456 48.1688 76.8737 48.1688H72.1825V58.4881ZM73.5825 52.8951V49.3688H76.9018C77.3649 49.3688 77.7369 49.4389 78.014 49.5828C78.5333 49.8495 78.793 50.3477 78.793 51.0846C78.793 51.7688 78.607 52.2424 78.2386 52.5021C77.8667 52.7653 77.3614 52.8951 76.7228 52.8951H73.5825Z"
              fill="#1C1B17"
            />
            <path
              d="M82.2492 58.4881H83.7194V56.9583H82.2492V58.4881Z"
              fill="#1C1B17"
            />
            <path
              d="M85.9579 58.4881H93.5509V57.26H87.3228V53.7617H92.9825V52.5653H87.3228V49.4354H93.4456V48.1688H85.9579V58.4881Z"
              fill="#1C1B17"
            />
            <path
              d="M94.5007 56.1266C94.5358 56.8775 94.7884 57.5056 95.2586 58.0144C95.7288 58.5231 96.5323 58.7758 97.6656 58.7758C98.7182 58.7758 99.5007 58.5336 100.016 58.0459C100.532 57.5582 100.788 56.9793 100.788 56.3091C100.788 55.6179 100.543 55.1091 100.052 54.7863C99.7358 54.5793 99.1147 54.3687 98.1884 54.1477L97.3393 53.9442C96.9674 53.8529 96.6832 53.7512 96.4937 53.6354C96.1639 53.4389 95.9989 53.1793 95.9989 52.8494C95.9989 52.5512 96.1218 52.3126 96.3744 52.1301C96.627 51.9477 96.9954 51.8565 97.4867 51.8565C98.22 51.8565 98.7358 52.0214 99.0305 52.3547C99.213 52.5863 99.3182 52.8459 99.3393 53.1301H100.536C100.543 52.6424 100.388 52.1863 100.073 51.7652C99.5639 51.1021 98.7358 50.7687 97.5884 50.7687C96.7112 50.7687 96.0095 50.9898 95.4902 51.4284C94.9709 51.8705 94.7112 52.4459 94.7112 53.1547C94.7112 53.7617 94.9884 54.2354 95.5393 54.5758C95.8481 54.7722 96.3288 54.9512 96.9814 55.1091L98.0025 55.3617C98.5498 55.4986 98.9147 55.6179 99.1007 55.7196C99.3919 55.888 99.5393 56.1336 99.5393 56.4565C99.5393 56.8845 99.3568 57.2003 98.9919 57.4038C98.6305 57.6073 98.2095 57.7091 97.7323 57.7091C96.9288 57.7091 96.3639 57.5056 96.0375 57.0986C95.8621 56.874 95.7533 56.5477 95.7147 56.1266H94.5007Z"
              fill="#1C1B17"
            />
            <path
              d="M102.122 50.9653H101.104V51.9969H102.122V56.9793C102.122 57.46 102.227 57.853 102.438 58.1548C102.648 58.4565 103.052 58.6074 103.641 58.6074C103.824 58.6074 103.992 58.5969 104.15 58.5793C104.308 58.5618 104.459 58.5302 104.602 58.4881V57.4846C104.508 57.4951 104.427 57.5056 104.357 57.5056C104.287 57.5091 104.22 57.5126 104.16 57.5126C103.929 57.5126 103.767 57.4846 103.669 57.4355C103.49 57.3442 103.402 57.1688 103.402 56.9091V51.9969H104.602V50.9653H103.402V48.8635H102.122V50.9653Z"
              fill="#1C1B17"
            />
            <path
              d="M107.595 54.1863C106.887 54.2775 106.315 54.5126 105.88 54.8951C105.445 55.281 105.227 55.8214 105.227 56.5161C105.227 57.1547 105.448 57.681 105.89 58.1056C106.332 58.5301 106.904 58.7407 107.602 58.7407C108.181 58.7407 108.715 58.6179 109.195 58.3687C109.68 58.1196 110.048 57.8284 110.308 57.4915C110.35 57.7898 110.42 58.0214 110.525 58.1863C110.722 58.4951 111.037 58.6494 111.473 58.6494C111.652 58.6494 111.792 58.6424 111.894 58.6284C111.995 58.6144 112.146 58.5793 112.343 58.5231V57.5898C112.262 57.6038 112.188 57.6144 112.118 57.6214C112.048 57.6284 111.985 57.6319 111.929 57.6319C111.757 57.6319 111.641 57.5898 111.588 57.5126C111.536 57.4319 111.508 57.3266 111.508 57.1968V52.86C111.508 52.1512 111.234 51.6249 110.687 51.288C110.136 50.9512 109.416 50.7828 108.532 50.7828C107.771 50.7828 107.101 50.9652 106.522 51.3266C105.946 51.6915 105.645 52.3407 105.62 53.2705H106.802C106.848 52.8775 106.95 52.5828 107.101 52.3863C107.378 52.0284 107.845 51.8494 108.504 51.8494C109.076 51.8494 109.511 51.9477 109.82 52.1442C110.125 52.3372 110.28 52.653 110.28 53.0845C110.28 53.2951 110.252 53.4565 110.195 53.5687C110.097 53.7758 109.901 53.8986 109.609 53.9337L107.595 54.1863ZM106.55 56.488C106.55 56.0073 106.743 55.6565 107.136 55.4389C107.364 55.3056 107.711 55.2108 108.167 55.1512L108.932 55.053C109.167 55.0249 109.402 54.9758 109.648 54.9126C109.89 54.8459 110.09 54.7617 110.245 54.6635V55.681C110.245 56.4565 109.89 57.0179 109.188 57.3582C108.771 57.5617 108.343 57.667 107.897 57.667C107.532 57.667 107.216 57.5617 106.95 57.3512C106.683 57.1407 106.55 56.853 106.55 56.488Z"
              fill="#1C1B17"
            />
            <path
              d="M113.544 50.9653H112.527V51.9969H113.544V56.9793C113.544 57.46 113.649 57.853 113.86 58.1548C114.071 58.4565 114.474 58.6074 115.064 58.6074C115.246 58.6074 115.414 58.5969 115.572 58.5793C115.73 58.5618 115.881 58.5302 116.025 58.4881V57.4846C115.93 57.4951 115.849 57.5056 115.779 57.5056C115.709 57.5091 115.642 57.5126 115.583 57.5126C115.351 57.5126 115.19 57.4846 115.092 57.4355C114.913 57.3442 114.825 57.1688 114.825 56.9091V51.9969H116.025V50.9653H114.825V48.8635H113.544V50.9653Z"
              fill="#1C1B17"
            />
            <path
              d="M117.958 54.1266C117.979 53.481 118.186 52.9477 118.576 52.5266C118.965 52.1091 119.449 51.8986 120.025 51.8986C120.828 51.8986 121.4 52.2038 121.744 52.8108C121.93 53.1407 122.049 53.5793 122.102 54.1266H117.958ZM120.106 50.7968C119.053 50.7968 118.2 51.1723 117.551 51.9266C116.899 52.681 116.572 53.6635 116.572 54.8705C116.572 56.0986 116.895 57.053 117.544 57.7337C118.19 58.4144 118.979 58.7547 119.909 58.7547C120.292 58.7547 120.632 58.7161 120.934 58.6424C121.495 58.5126 121.969 58.26 122.351 57.8845C122.576 57.667 122.783 57.3898 122.969 57.053C123.155 56.7126 123.264 56.4038 123.295 56.1266H122.053C121.962 56.4635 121.807 56.7547 121.586 57.0108C121.197 57.4459 120.674 57.667 120.018 57.667C119.316 57.667 118.8 57.4354 118.464 56.9723C118.13 56.5091 117.951 55.8951 117.93 55.1301H123.4C123.4 54.3723 123.362 53.8179 123.288 53.474C123.204 52.9652 123.039 52.5231 122.786 52.1442C122.527 51.7477 122.148 51.4214 121.649 51.1723C121.151 50.9231 120.635 50.7968 120.106 50.7968Z"
              fill="#1C1B17"
            />
            <path
              d="M266.667 251.386V271.035C266.667 274.134 264.151 276.649 261.053 276.649H181.053C177.954 276.649 175.439 274.134 175.439 271.035V251.386C175.439 248.288 177.954 245.772 181.053 245.772H261.053C264.151 245.772 266.667 248.288 266.667 251.386Z"
              fill="#FDFDFC"
            />
            <mask
              id="mask7_1_350"
              className="mask-type-luminance"
              maskUnits="userSpaceOnUse"
              x="183"
              y="254"
              width="15"
              height="15"
            >
              <path
                d="M183.5 254.434H197.535V268.469H183.5V254.434Z"
                fill="white"
              />
            </mask>
            <g mask="url(#mask7_1_350)">
              <path
                d="M188.206 266.93C188.929 267.241 189.7 267.397 190.518 267.397C191.342 267.397 192.116 267.241 192.839 266.93C193.562 266.618 194.191 266.194 194.726 265.655C195.261 265.117 195.685 264.487 195.997 263.763C196.309 263.04 196.466 262.27 196.466 261.451C196.466 260.626 196.31 259.852 195.997 259.129C195.686 258.406 195.262 257.777 194.727 257.242C194.192 256.707 193.562 256.283 192.839 255.971C192.116 255.659 191.342 255.503 190.517 255.503C189.699 255.503 188.928 255.659 188.205 255.972C187.482 256.284 186.852 256.707 186.313 257.242C185.775 257.778 185.351 258.407 185.039 259.13C184.727 259.853 184.572 260.627 184.572 261.452C184.572 262.27 184.727 263.041 185.039 263.763C185.351 264.486 185.775 265.117 186.314 265.655C186.852 266.193 187.482 266.618 188.206 266.93ZM193.837 260.005L189.661 264.18L187.181 261.691L187.971 260.898L189.661 262.588L193.037 259.212L193.837 260.005Z"
                fill="#5582D2"
              />
              <path
                d="M188.154 267.051C188.893 267.37 189.68 267.529 190.517 267.529C191.36 267.529 192.15 267.37 192.889 267.051C193.628 266.733 194.271 266.299 194.818 265.749C195.365 265.199 195.798 264.555 196.117 263.816C196.436 263.077 196.595 262.289 196.595 261.452C196.595 260.609 196.436 259.818 196.117 259.079C195.798 258.34 195.365 257.697 194.818 257.15C194.271 256.604 193.628 256.171 192.889 255.852C192.15 255.533 191.359 255.373 190.516 255.373C189.679 255.373 188.892 255.533 188.153 255.852C187.414 256.171 186.769 256.604 186.219 257.151C185.67 257.698 185.236 258.341 184.917 259.08C184.599 259.819 184.44 260.61 184.44 261.453C184.44 262.289 184.599 263.077 184.917 263.815C185.236 264.554 185.67 265.199 186.22 265.749C186.77 266.299 187.415 266.733 188.154 267.051Z"
                fill="#5683D2"
              />
              <path
                d="M193.909 259.974L189.641 264.241L187.107 261.697L187.914 260.886L189.641 262.614L193.092 259.163L193.909 259.974Z"
                fill="#FDFDFC"
              />
            </g>
            <path
              d="M206.653 259.134C206.653 259.93 206.895 260.551 207.379 261C207.863 261.453 208.614 261.772 209.632 261.965V265.793C208.839 265.727 208.295 265.428 208.004 264.902C207.839 264.604 207.737 264.137 207.698 263.495H206.456C206.456 264.302 206.589 264.941 206.856 265.414C207.344 266.288 208.27 266.772 209.632 266.86V268.221H210.298V266.86C211.147 266.765 211.796 266.576 212.246 266.285C213.056 265.758 213.46 264.874 213.46 263.628C213.46 262.769 213.144 262.116 212.512 261.678C212.123 261.411 211.386 261.123 210.298 260.818V257.397C210.944 257.421 211.414 257.671 211.712 258.144C211.87 258.4 211.965 258.709 212 259.064H213.228C213.204 258.271 212.944 257.632 212.446 257.148C211.947 256.664 211.232 256.39 210.298 256.323V255.404H209.632V256.337C208.691 256.348 207.958 256.639 207.435 257.207C206.916 257.779 206.653 258.421 206.653 259.134ZM207.919 259.049C207.919 258.664 208.049 258.299 208.312 257.948C208.572 257.597 209.014 257.407 209.632 257.383V260.685C209.109 260.583 208.691 260.4 208.382 260.137C208.074 259.874 207.919 259.513 207.919 259.049ZM210.298 265.828V262.134C210.884 262.292 211.302 262.46 211.551 262.639C211.979 262.944 212.196 263.386 212.196 263.972C212.196 264.344 212.116 264.667 211.958 264.951C211.653 265.499 211.098 265.79 210.298 265.828Z"
              fill="#1C1B17"
            />
            <path
              d="M214.17 266.558H221.075V265.365H215.58C215.703 264.867 215.998 264.414 216.468 264.007C216.731 263.779 217.089 263.537 217.549 263.285L218.51 262.751C219.359 262.278 219.945 261.874 220.275 261.544C220.84 260.972 221.124 260.285 221.124 259.478C221.124 258.716 220.858 258.021 220.328 257.397C219.794 256.776 218.952 256.464 217.802 256.464C216.416 256.464 215.447 256.951 214.9 257.927C214.591 258.478 214.43 259.193 214.416 260.067H215.703C215.721 259.442 215.819 258.955 215.998 258.604C216.328 257.944 216.928 257.618 217.794 257.618C218.38 257.618 218.847 257.79 219.202 258.134C219.552 258.478 219.728 258.944 219.728 259.53C219.728 260.032 219.535 260.478 219.152 260.867C218.907 261.116 218.482 261.418 217.879 261.769L216.531 262.548C215.626 263.071 215.019 263.656 214.707 264.295C214.394 264.937 214.216 265.692 214.17 266.558Z"
              fill="#1C1B17"
            />
            <path
              d="M221.961 256.667V257.941H227.526C226.817 258.751 226.143 259.713 225.501 260.825C224.413 262.727 223.712 264.639 223.396 266.558H224.792C225.006 265.527 225.182 264.783 225.319 264.316C225.529 263.597 225.838 262.797 226.245 261.923C226.659 261.021 227.133 260.186 227.67 259.407C228.206 258.628 228.635 258.085 228.957 257.772V256.667H221.961Z"
              fill="#1C1B17"
            />
            <path
              d="M230.341 268.695C230.896 268.597 231.285 268.337 231.51 267.913C231.734 267.492 231.847 267.004 231.847 266.446V265.028H230.341V266.558H231.11C231.117 266.59 231.124 266.621 231.127 266.646C231.127 266.674 231.131 266.702 231.131 266.734C231.131 266.934 231.096 267.137 231.025 267.348C230.892 267.748 230.664 267.976 230.341 268.032V268.695Z"
              fill="#1C1B17"
            />
            <path
              d="M236.731 265.681C235.913 265.681 235.338 265.204 235.001 264.253C234.78 263.632 234.671 262.807 234.671 261.783C234.671 260.418 234.843 259.386 235.187 258.688C235.531 257.986 236.078 257.639 236.822 257.639C237.632 257.639 238.18 258.007 238.46 258.744C238.745 259.481 238.885 260.421 238.885 261.565C238.885 263.148 238.689 264.228 238.299 264.811C237.91 265.39 237.387 265.681 236.731 265.681ZM236.748 256.499C235.303 256.499 234.303 257.264 233.748 258.79C233.453 259.607 233.306 260.59 233.306 261.734C233.306 263.207 233.552 264.383 234.043 265.26C234.636 266.309 235.534 266.832 236.741 266.832C238.082 266.832 239.046 266.19 239.636 264.909C240.043 264.014 240.246 262.881 240.246 261.516C240.246 260.074 240.022 258.937 239.573 258.109C238.99 257.035 238.05 256.499 236.748 256.499Z"
              fill="#1C1B17"
            />
            <path
              d="M244.444 265.681C243.627 265.681 243.051 265.204 242.715 264.253C242.494 263.632 242.385 262.807 242.385 261.783C242.385 260.418 242.557 259.386 242.901 258.688C243.244 257.986 243.792 257.639 244.536 257.639C245.346 257.639 245.894 258.007 246.174 258.744C246.458 259.481 246.599 260.421 246.599 261.565C246.599 263.148 246.402 264.228 246.013 264.811C245.623 265.39 245.101 265.681 244.444 265.681ZM244.462 256.499C243.016 256.499 242.016 257.264 241.462 258.79C241.167 259.607 241.02 260.59 241.02 261.734C241.02 263.207 241.265 264.383 241.757 265.26C242.35 266.309 243.248 266.832 244.455 266.832C245.795 266.832 246.76 266.19 247.35 264.909C247.757 264.014 247.96 262.881 247.96 261.516C247.96 260.074 247.736 258.937 247.287 258.109C246.704 257.035 245.764 256.499 244.462 256.499Z"
              fill="#1C1B17"
            />
            <path
              d="M252.158 265.681C251.341 265.681 250.765 265.204 250.428 264.253C250.207 263.632 250.099 262.807 250.099 261.783C250.099 260.418 250.271 259.386 250.614 258.688C250.958 257.986 251.506 257.639 252.249 257.639C253.06 257.639 253.607 258.007 253.888 258.744C254.172 259.481 254.313 260.421 254.313 261.565C254.313 263.148 254.116 264.228 253.727 264.811C253.337 265.39 252.814 265.681 252.158 265.681ZM252.176 256.499C250.73 256.499 249.73 257.264 249.176 258.79C248.881 259.607 248.734 260.59 248.734 261.734C248.734 263.207 248.979 264.383 249.471 265.26C250.064 266.309 250.962 266.832 252.169 266.832C253.509 266.832 254.474 266.19 255.064 264.909C255.471 264.014 255.674 262.881 255.674 261.516C255.674 260.074 255.449 258.937 255 258.109C254.418 257.035 253.478 256.499 252.176 256.499Z"
              fill="#1C1B17"
            />
            <path
              d="M126.053 172.702V192.351C126.053 195.449 123.537 197.965 120.439 197.965H40.7895C37.6911 197.965 35.1754 195.449 35.1754 192.351V172.702C35.1754 169.603 37.6911 167.088 40.7895 167.088H120.439C123.537 167.088 126.053 169.603 126.053 172.702Z"
              fill="#FDFDFC"
            />
            <mask
              id="mask8_1_350"
              className="mask-type-luminance"
              maskUnits="userSpaceOnUse"
              x="43"
              y="175"
              width="15"
              height="15"
            >
              <path
                d="M43.6386 175.844H57.4845V189.69H43.6386V175.844Z"
                fill="white"
              />
            </mask>
            <g mask="url(#mask8_1_350)">
              <g opacity="0.909852">
                <path
                  d="M48.2808 188.172C48.9942 188.479 49.7547 188.633 50.5619 188.633C51.3754 188.633 52.139 188.479 52.852 188.172C53.5651 187.865 54.1857 187.446 54.7136 186.915C55.2415 186.384 55.6593 185.762 55.9674 185.048C56.2754 184.335 56.4295 183.575 56.4295 182.767C56.4295 181.953 56.2758 181.19 55.9677 180.476C55.66 179.763 55.2418 179.142 54.714 178.614C54.1861 178.087 53.5655 177.669 52.852 177.361C52.1386 177.053 51.3747 176.899 50.5609 176.899C49.7537 176.899 48.9935 177.053 48.2801 177.361C47.5667 177.669 46.945 178.087 46.414 178.615C45.8831 179.143 45.4642 179.764 45.1568 180.477C44.8495 181.19 44.6958 181.954 44.6958 182.768C44.6958 183.575 44.8495 184.335 45.1568 185.048C45.4642 185.761 45.8834 186.383 46.4144 186.914C46.9454 187.445 47.5674 187.865 48.2808 188.172ZM53.8361 181.34L49.717 185.459L47.2704 183.003L48.0496 182.221L49.717 183.888L53.0476 180.558L53.8361 181.34Z"
                  fill="#5582D2"
                />
                <path
                  d="M48.2298 188.292C48.9588 188.606 49.7358 188.763 50.5608 188.763C51.3924 188.763 52.1725 188.606 52.9012 188.292C53.63 187.978 54.2645 187.55 54.8039 187.007C55.3434 186.465 55.7705 185.829 56.0853 185.1C56.4002 184.371 56.5576 183.594 56.5576 182.768C56.5576 181.937 56.4002 181.156 56.0856 180.427C55.771 179.698 55.3437 179.064 54.8042 178.524C54.2647 177.985 53.6305 177.558 52.9012 177.243C52.172 176.929 51.3914 176.771 50.5598 176.771C49.7348 176.771 48.9578 176.929 48.2288 177.243C47.4998 177.558 46.864 177.985 46.3215 178.525C45.779 179.064 45.3509 179.699 45.0368 180.428C44.7227 181.157 44.5656 181.937 44.5656 182.769C44.5656 183.594 44.7227 184.371 45.0368 185.1C45.3509 185.828 45.7792 186.464 46.322 187.007C46.8648 187.55 47.5008 187.978 48.2298 188.292Z"
                  fill="#5683D2"
                />
                <path
                  d="M53.9072 181.31L49.6971 185.52L47.1971 183.01L47.9933 182.21L49.6971 183.914L53.1013 180.51L53.9072 181.31Z"
                  fill="#FDFDFC"
                />
              </g>
            </g>
            <path
              d="M69.8386 180.751V187.874H71.1859V177.857H70.1895C70.0105 178.635 69.7438 179.127 69.3824 179.337C69.021 179.544 68.3859 179.692 67.4702 179.783V180.751H69.8386Z"
              fill="#1C1B17"
            />
            <path
              d="M77.3818 187.874H78.6485V183.885C78.6485 182.916 78.8415 182.246 79.2344 181.874C79.6239 181.506 80.059 181.32 80.5362 181.32C81.0625 181.32 81.4204 181.495 81.6099 181.846C81.7327 182.081 81.7923 182.453 81.7923 182.965V187.874H83.0801V183.499C83.0801 182.72 83.259 182.165 83.6169 181.832C83.9748 181.502 84.4029 181.334 84.8976 181.334C85.259 181.334 85.5643 181.428 85.8169 181.614C86.066 181.804 86.1923 182.148 86.1923 182.649V187.874H87.5046V182.867C87.5046 182.2 87.4064 181.671 87.2099 181.278C86.845 180.548 86.1572 180.183 85.1432 180.183C84.673 180.183 84.245 180.281 83.866 180.474C83.4871 180.667 83.1572 180.965 82.8765 181.369C82.7081 181.042 82.5186 180.793 82.3151 180.625C81.9502 180.33 81.466 180.183 80.866 180.183C80.3362 180.183 79.866 180.327 79.4485 180.611C79.2029 180.779 78.9327 181.049 78.6344 181.418V180.351H77.3818V187.874Z"
              fill="#1C1B17"
            />
            <path
              d="M92.0881 180.134C91.0144 180.134 90.1583 180.509 89.5197 181.256C88.8846 182.004 88.5653 183.011 88.5653 184.274C88.5653 185.453 88.8671 186.393 89.4741 187.092C90.0776 187.79 90.8916 188.141 91.9197 188.141C93.1513 188.141 94.0636 187.744 94.6495 186.955C95.2355 186.165 95.5267 185.162 95.5267 183.951C95.5267 182.699 95.1934 181.748 94.5302 181.102C93.8636 180.456 93.0495 180.134 92.0881 180.134ZM92.039 187.053C91.2846 187.053 90.7337 186.786 90.3864 186.253C90.039 185.72 89.8636 185.053 89.8636 184.253C89.8636 183.421 90.039 182.709 90.3864 182.12C90.7337 181.53 91.2881 181.235 92.053 181.235C92.9127 181.235 93.5197 181.583 93.8741 182.274C94.0951 182.713 94.2074 183.285 94.2074 183.986C94.2074 184.762 94.053 185.467 93.7443 186.102C93.4355 186.734 92.8671 187.053 92.039 187.053Z"
              fill="#1C1B17"
            />
            <path
              d="M96.7914 187.874H98.058V183.934C98.058 183.442 98.0896 183.064 98.1528 182.8C98.2159 182.534 98.3528 182.278 98.5633 182.028C98.8229 181.72 99.1282 181.516 99.4756 181.411C99.6685 181.351 99.9142 181.32 100.212 181.32C100.802 181.32 101.212 181.555 101.437 182.021C101.57 182.302 101.64 182.674 101.64 183.134V187.874H102.925V183.049C102.925 182.288 102.823 181.706 102.616 181.299C102.24 180.555 101.521 180.183 100.451 180.183C99.9633 180.183 99.5212 180.278 99.1247 180.471C98.7247 180.664 98.3492 180.979 97.9949 181.418V180.351H96.7914V187.874Z"
              fill="#1C1B17"
            />
            <path
              d="M104.758 180.351H103.74V181.383H104.758V186.365C104.758 186.846 104.863 187.239 105.074 187.541C105.284 187.842 105.688 187.993 106.277 187.993C106.46 187.993 106.628 187.983 106.786 187.965C106.944 187.948 107.095 187.916 107.239 187.874V186.871C107.144 186.881 107.063 186.892 106.993 186.892C106.923 186.895 106.856 186.899 106.796 186.899C106.565 186.899 106.403 186.871 106.305 186.821C106.126 186.73 106.039 186.555 106.039 186.295V181.383H107.239V180.351H106.039V178.25H104.758V180.351Z"
              fill="#1C1B17"
            />
            <path
              d="M108.214 187.874H109.48V183.885C109.48 182.881 109.691 182.2 110.119 181.839C110.543 181.481 111.021 181.299 111.543 181.299C112.175 181.299 112.607 181.506 112.838 181.916C112.979 182.176 113.049 182.579 113.049 183.134V187.874H114.347V183.049C114.347 182.309 114.242 181.73 114.031 181.313C113.642 180.551 112.901 180.169 111.81 180.169C111.203 180.169 110.694 180.302 110.287 180.569C110.049 180.723 109.779 180.99 109.48 181.369V177.52H108.214V187.874Z"
              fill="#1C1B17"
            />
            <g opacity="0.709852">
              <path
                d="M291.181 145.07V164.719C291.181 167.818 288.665 170.333 285.567 170.333H204.433C201.335 170.333 198.819 167.818 198.819 164.719V145.07C198.819 141.972 201.335 139.456 204.433 139.456H285.567C288.665 139.456 291.181 141.972 291.181 145.07Z"
                fill="#FDFDFC"
              />
            </g>
            <g opacity="0.709852">
              <path
                d="M232.828 149.642C231.313 149.642 230.127 150.172 229.264 151.232C228.471 152.207 228.071 153.453 228.071 154.979C228.071 156.983 228.6 158.467 229.66 159.428C230.467 160.155 231.464 160.516 232.646 160.516C234.021 160.516 235.113 160.074 235.923 159.19C236.6 158.453 236.997 157.544 237.12 156.456H235.755C235.618 157.134 235.407 157.685 235.127 158.099C234.6 158.892 233.828 159.288 232.818 159.288C231.716 159.288 230.892 158.913 230.337 158.158C229.783 157.407 229.506 156.425 229.506 155.218C229.506 153.741 229.811 152.646 230.425 151.93C231.039 151.214 231.846 150.856 232.842 150.856C233.66 150.856 234.299 151.053 234.751 151.442C235.204 151.828 235.506 152.358 235.657 153.021H237.021C236.941 152.144 236.544 151.365 235.832 150.674C235.12 149.986 234.12 149.642 232.828 149.642Z"
                fill="#1C1B17"
              />
              <path
                d="M238.951 160.242H240.365V149.923H238.951V160.242Z"
                fill="#1C1B17"
              />
              <path
                d="M241.846 156.885H245.372V155.586H241.846V156.885Z"
                fill="#1C1B17"
              />
              <path
                d="M249.496 153.12V160.242H250.844V150.225H249.847C249.668 151.004 249.401 151.495 249.04 151.706C248.679 151.913 248.044 152.06 247.128 152.151V153.12H249.496Z"
                fill="#1C1B17"
              />
              <path
                d="M258.446 160.242V157.783H259.927V156.681H258.446V150.155H257.376L252.769 156.548V157.783H257.18V160.242H258.446ZM253.934 156.681L257.159 152.113V156.681H253.934Z"
                fill="#1C1B17"
              />
              <path
                d="M262.311 154.885C261.739 155.113 261.308 155.442 261.016 155.878C260.725 156.309 260.581 156.825 260.581 157.418C260.581 158.428 260.922 159.2 261.595 159.734C262.273 160.263 263.101 160.53 264.08 160.53C265.167 160.53 266.006 160.221 266.602 159.607C267.195 158.99 267.494 158.239 267.494 157.355C267.494 156.607 267.269 155.997 266.823 155.53C266.585 155.281 266.255 155.06 265.837 154.867C266.209 154.656 266.487 154.442 266.666 154.221C266.985 153.835 267.143 153.327 267.143 152.699C267.143 152.018 266.869 151.425 266.322 150.916C265.774 150.411 265.02 150.155 264.055 150.155C263.058 150.155 262.29 150.425 261.746 150.962C261.206 151.502 260.932 152.144 260.932 152.895C260.932 153.495 261.118 153.983 261.487 154.355C261.683 154.558 261.96 154.734 262.311 154.885ZM264.108 159.379C263.378 159.379 262.837 159.186 262.49 158.807C262.139 158.425 261.967 157.972 261.967 157.446C261.967 156.839 262.157 156.362 262.539 156.018C262.918 155.674 263.413 155.502 264.016 155.502C264.641 155.502 265.15 155.671 265.55 156.007C265.946 156.344 266.146 156.839 266.146 157.488C266.146 158.116 265.953 158.59 265.567 158.906C265.178 159.221 264.694 159.379 264.108 159.379ZM264.027 154.397C263.55 154.397 263.136 154.263 262.785 153.997C262.437 153.73 262.262 153.358 262.262 152.885C262.262 152.463 262.395 152.095 262.666 151.779C262.939 151.463 263.378 151.309 263.985 151.309C264.599 151.309 265.051 151.463 265.353 151.779C265.651 152.095 265.802 152.439 265.802 152.814C265.802 153.246 265.644 153.618 265.332 153.93C265.016 154.242 264.585 154.397 264.027 154.397Z"
                fill="#1C1B17"
              />
              <path
                d="M270.025 154.885C269.453 155.113 269.021 155.442 268.73 155.878C268.439 156.309 268.295 156.825 268.295 157.418C268.295 158.428 268.636 159.2 269.309 159.734C269.986 160.263 270.814 160.53 271.793 160.53C272.881 160.53 273.72 160.221 274.316 159.607C274.909 158.99 275.207 158.239 275.207 157.355C275.207 156.607 274.983 155.997 274.537 155.53C274.299 155.281 273.969 155.06 273.551 154.867C273.923 154.656 274.2 154.442 274.379 154.221C274.699 153.835 274.857 153.327 274.857 152.699C274.857 152.018 274.583 151.425 274.036 150.916C273.488 150.411 272.734 150.155 271.769 150.155C270.772 150.155 270.004 150.425 269.46 150.962C268.92 151.502 268.646 152.144 268.646 152.895C268.646 153.495 268.832 153.983 269.2 154.355C269.397 154.558 269.674 154.734 270.025 154.885ZM271.821 159.379C271.092 159.379 270.551 159.186 270.204 158.807C269.853 158.425 269.681 157.972 269.681 157.446C269.681 156.839 269.871 156.362 270.253 156.018C270.632 155.674 271.127 155.502 271.73 155.502C272.355 155.502 272.864 155.671 273.264 156.007C273.66 156.344 273.86 156.839 273.86 157.488C273.86 158.116 273.667 158.59 273.281 158.906C272.892 159.221 272.407 159.379 271.821 159.379ZM271.741 154.397C271.264 154.397 270.85 154.263 270.499 153.997C270.151 153.73 269.976 153.358 269.976 152.885C269.976 152.463 270.109 152.095 270.379 151.779C270.653 151.463 271.092 151.309 271.699 151.309C272.313 151.309 272.765 151.463 273.067 151.779C273.365 152.095 273.516 152.439 273.516 152.814C273.516 153.246 273.358 153.618 273.046 153.93C272.73 154.242 272.299 154.397 271.741 154.397Z"
                fill="#1C1B17"
              />
              <path
                d="M281.588 160.242V157.783H283.068V156.681H281.588V150.155H280.518L275.911 156.548V157.783H280.321V160.242H281.588ZM277.075 156.681L280.3 152.113V156.681H277.075Z"
                fill="#1C1B17"
              />
            </g>
          </g>
        </svg>
      </div>
      <div
        id="heroPartners"
        className="items-center justify-around py-10 hidden lg:grid lg:grid-cols-8 lg:justify-items-center"
      >
        <svg
          width="60"
          height="25"
          viewBox="0 0 60 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M59.64 14.28H51.58C51.77 16.21 53.18 16.83 54.78 16.83C56.42 16.83 57.74 16.46 58.83 15.88V19.2C57.447 19.9959 55.864 20.3777 54.27 20.3C50.26 20.3 47.44 17.8 47.44 12.82C47.44 8.63 49.83 5.3 53.74 5.3C57.66 5.3 59.7 8.58 59.7 12.8C59.7 13.2 59.66 14.06 59.64 14.28ZM53.72 8.66C52.69 8.66 51.55 9.39 51.55 11.24H55.8C55.8 9.39 54.73 8.66 53.72 8.66ZM40.95 20.3C39.51 20.3 38.63 19.7 38.05 19.26L38.03 23.89L33.91 24.76V5.57H37.67L37.75 6.59C38.6221 5.76279 39.778 5.30115 40.98 5.3C43.88 5.3 46.6 7.9 46.6 12.7C46.6 17.93 43.9 20.3 40.95 20.3ZM40 8.95C39.05 8.95 38.46 9.29 38.03 9.76L38.05 15.88C38.45 16.32 39.03 16.66 40 16.66C41.52 16.66 42.54 15.01 42.54 12.79C42.54 10.64 41.5 8.95 40 8.95ZM28.24 5.57H32.37V20.01H28.24V5.57ZM28.24 0.87L32.37 0V3.36L28.24 4.24V0.88V0.87ZM23.92 10.22V20.01H19.8V5.57H23.5L23.62 6.79C24.62 5.02 26.69 5.38 27.24 5.57V9.36C26.72 9.19 24.95 8.93 23.92 10.22ZM15.37 14.94C15.37 17.37 17.97 16.62 18.49 16.4V19.76C17.94 20.06 16.95 20.3 15.6 20.3C15.0373 20.3164 14.4772 20.2182 13.9537 20.0113C13.4302 19.8044 12.9543 19.4932 12.5549 19.0966C12.1554 18.7 11.8409 18.2262 11.6303 17.7042C11.4197 17.1822 11.3176 16.6228 11.33 16.06L11.34 2.89L15.36 2.03V5.57H18.5V9.1H15.37V14.95V14.94ZM10.46 15.64C10.46 18.61 8.15 20.3 4.73 20.3C3.1953 20.2988 1.6772 19.9823 0.27 19.37V15.44C1.65 16.19 3.37 16.75 4.73 16.75C5.65 16.75 6.26 16.51 6.26 15.75C6.26 13.77 0 14.51 0 9.95C0 7.04 2.28 5.3 5.62 5.3C6.98 5.3 8.34 5.5 9.71 6.05V9.93C8.444 9.2637 7.0403 8.9008 5.61 8.87C4.75 8.87 4.17 9.12 4.17 9.77C4.17 11.62 10.46 10.74 10.46 15.65V15.64Z"
            fill="white"
            fillOpacity="0.6"
          />
        </svg>
        <svg
          width="82"
          height="24"
          viewBox="0 0 82 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <mask
            id="mask0_1_28"
            className="mask-type-luminance"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="82"
            height="24"
          >
            <path
              d="M81.1951 0H0V23.0368H81.1951V0Z"
              fill="white"
              fillOpacity="0.8"
            />
          </mask>
          <g mask="url(#mask0_1_28)">
            <path
              d="M17.3158 4.17908C17.2334 4.17217 15.6204 4.14766 15.6204 4.14766C15.6204 4.14766 14.2713 2.83756 14.1381 2.70428C14.0884 2.65462 14.0211 2.62884 13.9507 2.61816L13.9513 22.6587L19.997 21.1563C19.997 21.1563 17.5302 4.47833 17.5144 4.3639C17.4988 4.24947 17.3981 4.18599 17.3158 4.17908Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M17.3153 4.17836C17.3983 4.18527 17.4983 4.24875 17.5139 4.36318C17.5297 4.47761 19.9965 21.1561 19.9965 21.1561L13.9502 22.6592L0 20.2465C0 20.2465 1.6646 7.37441 1.7262 6.92111C1.8092 6.32138 1.8293 6.3019 2.4655 6.10201C2.4791 6.09763 2.9083 5.96471 3.5915 5.75313C3.892 5.66006 4.2417 5.55177 4.6268 5.4325C4.7613 4.46881 5.236 3.22408 5.8596 2.23333C6.746 0.82517 7.8392 0.0324603 8.9368 0.00103027C9.5058 -0.0159497 9.9804 0.17705 10.3506 0.57309C10.377 0.60201 10.4022 0.63155 10.4273 0.66173C10.4336 0.66119 10.4399 0.660651 10.4462 0.660111C10.4989 0.655561 10.5511 0.65104 10.604 0.65104H10.6071C11.457 0.6523 12.1605 1.13698 12.6407 2.05354C12.7897 2.33769 12.8941 2.62058 12.9652 2.85067C13.0737 2.81705 13.171 2.78693 13.2557 2.76072C13.502 2.68446 13.6428 2.6407 13.6428 2.6407C13.744 2.61052 14.0043 2.57029 14.1376 2.70356C14.2708 2.83683 15.6199 4.14694 15.6199 4.14694C15.6199 4.14694 17.233 4.17144 17.3153 4.17836ZM11.573 3.28162C11.821 3.20481 12.0535 3.13282 12.2667 3.06692C12.0938 2.50491 11.6839 1.56257 10.851 1.40478C11.11 2.07304 11.176 2.84627 11.1842 3.40198C11.3175 3.36074 11.4472 3.32056 11.573 3.28162ZM8.1252 4.34935L10.4543 3.6283C10.4619 3.02166 10.3959 2.12458 10.0922 1.49091C9.7691 1.62419 9.4963 1.85741 9.3014 2.06675C8.7771 2.62939 8.3502 3.48748 8.1252 4.34935ZM9.6189 0.90439C9.4334 0.78243 9.2165 0.72585 8.9588 0.73151C7.2646 0.78054 5.7867 3.4265 5.4088 5.18986C5.7556 5.08276 6.1197 4.96995 6.494 4.85401C6.7655 4.76988 7.0424 4.6841 7.3218 4.59766C7.5349 3.47742 8.0692 2.31632 8.7664 1.56823C9.0355 1.27969 9.3221 1.0584 9.6189 0.90439ZM9.8977 9.91471L10.5999 7.28761C10.5999 7.28761 9.9945 6.98591 8.8115 7.06191C5.7405 7.25561 4.3487 9.40301 4.4826 11.5221C4.5719 12.9368 5.4054 13.5283 6.136 14.0466C6.7059 14.451 7.2131 14.8109 7.2555 15.4826C7.2788 15.8528 7.0487 16.3766 6.405 16.4174C5.4193 16.4796 4.1878 15.5505 4.1878 15.5505L3.7169 17.5533C3.7169 17.5533 4.9402 18.8641 7.1625 18.7239C9.0138 18.607 10.2988 17.1259 10.1624 14.9608C10.0574 13.2962 8.8852 12.5446 7.9587 11.9505C7.3534 11.5624 6.853 11.2415 6.8237 10.7772C6.8098 10.5616 6.8243 9.70281 8.1859 9.61671C9.1144 9.55831 9.8977 9.91471 9.8977 9.91471Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              d="M27.9593 12.7889C27.2641 12.4117 26.9068 12.0937 26.9068 11.6566C26.9068 11.1004 27.4031 10.7431 28.1782 10.7431C29.0804 10.7431 29.886 11.1203 29.886 11.1203L30.5213 9.17367C30.5213 9.17367 29.9371 8.71667 28.2175 8.71667C25.8244 8.71667 24.1658 10.0872 24.1658 12.0139C24.1658 13.1063 24.9402 13.9405 25.9734 14.536C26.8076 15.0123 27.1057 15.3503 27.1057 15.8466C27.1057 16.3629 26.6886 16.7801 25.9142 16.7801C24.7601 16.7801 23.6701 16.1839 23.6701 16.1839L22.9949 18.1305C22.9949 18.1305 24.0018 18.8058 25.696 18.8058C28.1588 18.8058 29.9265 17.5943 29.9265 15.4095C29.9259 14.2386 29.0324 13.4043 27.9593 12.7889Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              d="M37.77 8.69725C36.5584 8.69725 35.605 9.27345 34.8705 10.147L34.8306 10.1271L35.8831 4.62573H33.1422L30.4809 18.6274H33.2219L34.1354 13.8414C34.4926 12.0338 35.4261 10.9221 36.3003 10.9221C36.9156 10.9221 37.1545 11.3392 37.1545 11.9353C37.1545 12.3125 37.1145 12.7695 37.0353 13.1467L36.0028 18.6281H38.7439L39.8161 12.9678C39.9355 12.3717 40.0151 11.6572 40.0151 11.1802C40.014 9.63065 39.1998 8.69725 37.77 8.69725Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              d="M46.2112 8.69727C42.914 8.69727 40.73 11.6765 40.73 14.993C40.73 17.1179 42.0405 18.8257 44.5035 18.8257C47.7407 18.8257 49.9254 15.9263 49.9254 12.5301C49.9254 10.5641 48.7733 8.69727 46.2112 8.69727ZM44.8608 16.7213C43.9272 16.7213 43.5299 15.927 43.5299 14.9337C43.5299 13.3649 44.3445 10.8029 45.834 10.8029C46.8072 10.8029 47.1244 11.6371 47.1244 12.4515C47.1244 14.1393 46.311 16.7213 44.8608 16.7213Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              d="M56.9341 8.69727C55.0844 8.69727 54.0345 10.3259 54.0345 10.3259H53.9952L54.1542 8.85627H51.7312C51.6122 9.84957 51.3932 11.3585 51.1753 12.4908L49.2685 22.52H52.0095L52.7637 18.4685H52.8238C52.8238 18.4685 53.3861 18.8257 54.4326 18.8257C57.6501 18.8257 59.7551 15.5292 59.7551 12.1921C59.7551 10.3459 58.9401 8.69727 56.9341 8.69727ZM54.3129 16.7606C53.6014 16.7606 53.1803 16.3634 53.1803 16.3634L53.6373 13.8014C53.9552 12.0936 54.8487 10.9613 55.8023 10.9613C56.6361 10.9613 56.8941 11.7357 56.8941 12.4708C56.8941 14.2385 55.8421 16.7606 54.3129 16.7606Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              d="M63.6691 4.76489C62.7951 4.76489 62.1001 5.46011 62.1001 6.3536C62.1001 7.16798 62.6161 7.72408 63.3911 7.72408H63.4301C64.2851 7.72408 65.0191 7.14798 65.0391 6.13539C65.0391 5.341 64.5031 4.76489 63.6691 4.76489Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              d="M59.8361 18.6274H62.5761L64.4441 8.91614H61.6831L59.8361 18.6274Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              d="M71.4151 8.89625H69.5091L69.6081 8.43915C69.7671 7.50575 70.3231 6.67155 71.2361 6.67155C71.7241 6.67155 72.1101 6.81055 72.1101 6.81055L72.6461 4.66568C72.6461 4.66568 72.1701 4.42749 71.1561 4.42749C70.1831 4.42749 69.2111 4.70556 68.4751 5.34092C67.5421 6.13532 67.1051 7.28695 66.8871 8.43915L66.8081 8.89625H65.5361L65.1391 10.962H66.4101L64.9611 18.628H67.7021L69.1511 10.962H71.0381L71.4151 8.89625Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              d="M78.0091 8.91635C78.0091 8.91635 76.2951 13.2328 75.5261 15.5891H75.4861C75.4341 14.8303 74.8111 8.91635 74.8111 8.91635H71.9311L73.5801 17.8331C73.6201 18.0315 73.6001 18.1511 73.5201 18.2902C73.2021 18.9057 72.6661 19.5017 72.0301 19.9388C71.5141 20.316 70.9381 20.5542 70.4821 20.7133L71.2361 23.037C71.7921 22.9179 72.9441 22.4609 73.9171 21.5475C75.1691 20.3759 76.3201 18.5683 77.5121 16.1054L80.8681 8.91565L78.0091 8.91635Z"
              fill="white"
              fillOpacity="0.8"
            />
          </g>
        </svg>
        <svg
          width="100"
          height="19"
          viewBox="0 0 100 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <mask
            id="mask0_1_36"
            className="mask-type-luminance"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100"
            height="19"
          >
            <path
              d="M99.7337 0H0V18.1463H99.7337V0Z"
              fill="white"
              fillOpacity="0.8"
            />
          </mask>
          <g mask="url(#mask0_1_36)">
            <path
              d="M30.4686 2.44514L35.2817 15.1947H32.6204L31.6016 12.4614H26.3054L25.2866 15.2035H22.6779L27.4647 2.45385L30.4686 2.44514ZM27.131 10.2433H30.7584L28.9403 5.34433L27.131 10.2433ZM47.3496 15.2035H45.066L39.0672 6.40973V15.2035H36.5465V2.45385H39.2077L44.8377 10.8109V2.44514H47.3584L47.3496 15.2035ZM49.5981 2.44514H54.016C58.0562 2.44514 60.5157 4.93393 60.5157 8.81993C60.5157 12.7059 58.0562 15.1947 54.016 15.1947H49.5981V2.44514ZM54.016 12.9679C56.4928 12.9679 57.9245 11.3349 57.9245 8.83743C57.9245 6.30493 56.4928 4.69813 53.9984 4.69813H52.1715V12.9679H54.016ZM61.9471 10.1036V2.45385H64.5817V10.0162C64.5817 12.1645 65.6367 13.0901 67.2347 13.0901C68.8417 13.0901 69.8957 12.1645 69.8957 10.0162V2.45385H72.5217V10.1036C72.5217 13.6228 70.3877 15.3781 67.2257 15.3781C64.0637 15.3781 61.9471 13.6228 61.9471 10.1036ZM77.1947 15.2035H74.5687V2.45385H79.8207C82.7717 2.45385 84.6077 3.83363 84.6077 6.47083C84.6077 8.40073 83.5537 9.70193 81.7527 10.2171L84.9507 15.2035H81.9457L78.9867 10.4616H77.1947V15.2035ZM79.6807 8.27853C81.2167 8.27853 81.9987 7.61483 81.9987 6.47953C81.9987 5.32693 81.2077 4.67193 79.6807 4.67193H77.1947V8.27853H79.6807ZM88.9817 15.2035H86.3547V2.45385H88.9897L88.9817 15.2035ZM91.2127 2.44514H93.8467V12.9417H99.7407V15.2035H91.2207L91.2127 2.44514ZM19.4809 11.5707C19.2262 11.4484 18.9803 11.3087 18.7344 11.169C17.9185 10.6924 17.1585 10.1272 16.4683 9.48363C16.2311 9.26533 15.994 9.03823 15.7744 8.79373C13.7865 6.64623 12.6046 3.88263 12.4281 0.96932L12.4018 0.20958V0.13972C12.4029 0.1218 12.4004 0.10382 12.3943 0.0869101C12.3883 0.0699901 12.3787 0.0545003 12.3664 0.0414003C12.3541 0.0282903 12.3391 0.0178601 12.3225 0.0107301C12.3059 0.00361011 12.2881 -3.96747e-05 12.27 3.25257e-07H7.211C7.1929 -3.96747e-05 7.175 0.00361011 7.1584 0.0107301C7.1418 0.0178601 7.1269 0.0282903 7.1146 0.0414003C7.1022 0.0545003 7.0926 0.0699901 7.0866 0.0869101C7.0805 0.10382 7.078 0.1218 7.0792 0.13972V0.20958L7.0528 0.96932C6.8766 3.84603 5.7213 6.57773 3.7767 8.71513C3.5572 8.95973 3.32 9.19543 3.0829 9.41373C2.3938 10.0686 1.6338 10.6455 0.816899 11.1341C0.572499 11.2761 0.323598 11.4101 0.0702981 11.5357C0.0388981 11.5508 0.0147975 11.5777 0.00319753 11.6104C-0.00830247 11.6432 -0.0063025 11.6791 0.0087975 11.7104C0.122998 11.9724 0.237197 12.2168 0.360097 12.4439C0.803497 13.2957 1.362 14.0831 2.0201 14.7843C2.2134 14.9938 2.4242 15.1947 2.635 15.3955C4.5818 17.1695 7.1253 18.1557 9.7661 18.1606C12.4068 18.1654 14.9541 17.1885 16.9075 15.4217C17.1271 15.2209 17.3291 15.02 17.5223 14.8192C18.1828 14.1212 18.7442 13.3367 19.1911 12.4876C19.3196 12.2457 19.4368 11.998 19.5424 11.7453C19.5575 11.714 19.5595 11.6781 19.548 11.6454C19.5365 11.6126 19.5123 11.5857 19.4809 11.5707ZM4.2423 14.9851C4.244 15.0101 4.2385 15.0352 4.2262 15.0572C4.2141 15.0792 4.1958 15.0973 4.1736 15.1093C4.1514 15.1212 4.1262 15.1266 4.101 15.1247C4.0757 15.1228 4.0517 15.1137 4.0314 15.0986C3.8734 14.9822 3.7212 14.8599 3.5747 14.7319C3.3464 14.5397 3.1532 14.3476 2.9687 14.1642C2.3787 13.5559 1.8735 12.8717 1.4668 12.1296C1.4503 12.1004 1.4457 12.066 1.4538 12.0336C1.462 12.0011 1.4824 11.9729 1.5107 11.9549C2.2412 11.5121 2.9292 11.0035 3.566 10.4354C3.7943 10.2346 4.0227 10.0162 4.2335 9.79803C5.95 8.05293 7.1633 5.88143 7.7467 3.51053C7.7467 3.47573 7.7606 3.44243 7.7853 3.41783C7.81 3.39333 7.8435 3.37953 7.8785 3.37953C7.9134 3.37953 7.9469 3.39333 7.9716 3.41783C7.9963 3.44243 8.0102 3.47573 8.0102 3.51053C8.2493 4.74083 8.6234 5.94153 9.1257 7.09093C9.1342 7.10863 9.1387 7.12803 9.1387 7.14763C9.1387 7.16733 9.1342 7.18673 9.1257 7.20443C8.2718 8.98613 7.0992 10.5988 5.6651 11.9636C5.4485 12.1554 5.2432 12.3595 5.0503 12.5749C4.6542 13.0353 4.3902 13.5934 4.2861 14.1905C4.251 14.3835 4.2333 14.5793 4.2335 14.7756V14.9851H4.2423ZM12.7882 12.4527C12.8032 12.4668 12.8147 12.4842 12.8217 12.5036C12.8287 12.5229 12.831 12.5437 12.8284 12.5641C12.8259 12.5845 12.8185 12.604 12.8069 12.621C12.7953 12.6381 12.7799 12.6522 12.7619 12.6622C11.8675 13.1872 10.8493 13.4673 9.8108 13.4744H9.7844C8.7125 13.4738 7.6615 13.1807 6.7454 12.6273C6.7289 12.6171 6.7149 12.6033 6.7043 12.587C6.6938 12.5707 6.687 12.5523 6.6845 12.5331C6.682 12.5138 6.6838 12.4943 6.6897 12.4759C6.6958 12.4574 6.7058 12.4406 6.7191 12.4265C6.9826 12.1645 7.2461 11.885 7.4832 11.6056C8.3041 10.6743 9.0225 9.65843 9.6263 8.57543C9.6379 8.55553 9.6545 8.53883 9.6745 8.52743C9.6946 8.51583 9.7173 8.50973 9.7405 8.50973C9.7637 8.50973 9.7864 8.51583 9.8064 8.52743C9.8265 8.53883 9.8431 8.55553 9.8547 8.57543C10.6449 10.0008 11.6323 11.3089 12.7882 12.4614V12.4527ZM5.7266 13.4482C5.7363 13.4337 5.7488 13.4214 5.7634 13.4118C5.778 13.4021 5.7943 13.3956 5.8115 13.3923C5.8287 13.389 5.8463 13.3893 5.8634 13.3928C5.8805 13.3964 5.8967 13.4034 5.911 13.4133C7.057 14.1764 8.4051 14.5838 9.7844 14.5834L10.1006 14.5747C10.3774 14.5626 10.653 14.5334 10.9262 14.4873C11.9096 14.3249 12.8468 13.9557 13.6753 13.4045C13.699 13.3887 13.7273 13.3811 13.7558 13.3826C13.7843 13.3842 13.8115 13.395 13.8334 13.4133C14.4147 13.9067 15.0279 14.3618 15.669 14.7756C15.6871 14.7875 15.702 14.8037 15.7123 14.8227C15.7226 14.8418 15.728 14.8631 15.728 14.8846C15.728 14.9063 15.7226 14.9276 15.7123 14.9466C15.702 14.9656 15.6871 14.9819 15.669 14.9938C14.0194 16.2974 11.9793 17.0165 9.8722 17.0373H9.7932C9.3613 17.0361 8.9301 17.007 8.502 16.95C7.5685 16.8247 6.6594 16.5597 5.8056 16.164C5.7845 16.1543 5.7663 16.1393 5.7529 16.1204C5.4725 15.7314 5.3202 15.2656 5.317 14.787C5.3139 14.3085 5.46 13.8407 5.7354 13.4482H5.7266ZM14.4921 12.5749L13.8597 12.0073C12.3754 10.6039 11.1689 8.93623 10.3026 7.09093C10.143 6.75313 9.9964 6.40943 9.8634 6.06043C9.2675 4.52243 8.912 2.90261 8.8094 1.2575C8.8069 1.23889 8.8085 1.21995 8.814 1.20199C8.8194 1.18402 8.8287 1.16744 8.8412 1.15336C8.8537 1.13928 8.8691 1.12804 8.8864 1.12039C8.9036 1.11274 8.9223 1.10887 8.9412 1.10904H11.2248C11.2422 1.10785 11.2595 1.11008 11.2759 1.11559C11.2924 1.1211 11.3076 1.12978 11.3206 1.14114C11.3337 1.1525 11.3444 1.16631 11.352 1.18179C11.3597 1.19725 11.3642 1.21408 11.3653 1.23129L11.4356 1.97356C11.8297 4.95533 13.193 7.72743 15.3177 9.86783C15.5285 10.0861 15.7569 10.2957 15.9853 10.4965C16.6222 11.0592 17.3102 11.562 18.0405 11.9986C18.0688 12.0166 18.0892 12.0447 18.0974 12.0772C18.1056 12.1097 18.1009 12.144 18.0844 12.1732C17.7069 12.8499 17.2467 13.4776 16.7142 14.042C16.6939 14.0651 16.6661 14.0804 16.6356 14.0852C16.6051 14.0899 16.5739 14.0839 16.5474 14.0682C15.8245 13.624 15.1373 13.1247 14.4921 12.5749Z"
              fill="white"
              fillOpacity="0.8"
            />
          </g>
        </svg>
        <svg
          width="92"
          height="18"
          viewBox="0 0 92 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22.1486 15.3922L21.6011 13.772L21.0536 15.3922H19.2824L20.7195 16.3836L20.1721 18.0039L21.6051 17.0009L23.0382 18.0039L22.4908 16.3836L23.9239 15.3883H22.1526L22.1486 15.3922ZM20.4699 5.1693L24.0527 2.12945L21.5488 0L15.5386 5.0999V9.3433L20.4699 5.1693ZM24.0527 9.027L21.5488 6.8976L15.5386 11.9974V16.2409L20.4699 12.0746L24.0527 9.027ZM24.3425 9.2739L21.8346 11.4033L27.6314 16.3103V12.0669L24.3425 9.2739ZM21.8346 4.5058L27.6314 9.4051V5.1693L24.3425 2.37634L21.8346 4.5058ZM3.4096 10.7784H8.7918V14.4625H3.4096V10.7784ZM3.4096 3.95799H8.7918V7.6421H3.4096V3.95799ZM9.8183 17.6142L12.1934 15.3382V10.709L10.4302 9.1967L12.2015 7.7154V3.08616L9.8143 0.79854H0V17.6181L9.8183 17.6142ZM39.6316 8.0626H34.4386V3.95414H39.6316V8.0626ZM43.0412 8.7184V3.08616L40.6259 0.81012H31.029V17.6297H34.4386V11.2105H37.5061L39.6799 17.6142H43.1137L40.7386 10.9481L43.0412 8.7184ZM54.9609 8.0626H49.7679V3.95414H54.9609V8.0626ZM58.3705 8.7184V3.08616L55.9552 0.81012H46.3583V17.6297H49.7679V11.2105H52.8354L55.0092 17.6142H58.443L56.0679 10.9481L58.3705 8.7184ZM68.958 17.6181V10.9443L74.384 0.79854H70.697L67.235 7.3103L63.813 0.79854H60.1498L65.544 10.9944V17.6181H68.958ZM89.601 17.6181L92 15.3421V10.4929L90.056 8.4946L83.401 7.0287V3.95799H88.594V6.0604H92.004V3.08616L89.605 0.81012H82.399L79.992 3.08616V7.9353L81.984 9.9721L88.594 11.3995V14.4664H83.401V12.3639H79.992V15.3459L82.395 17.6219H89.601V17.6181ZM79.263 0.79854H76.566L74.594 4.5559H76.977L79.259 0.8024L79.263 0.79854Z"
            fill="white"
            fillOpacity="0.6"
          />
        </svg>
        <svg
          width="170"
          height="30"
          viewBox="0 0 170 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M50.3724 5.87153C48.4214 4.99518 46.3494 4.35648 44.1866 4C43.9143 4.46046 43.6119 5.0843 43.4001 5.57447C41.0997 5.24768 38.816 5.24768 36.5473 5.57447C36.3356 5.0843 36.0179 4.46046 35.7608 4C33.583 4.35648 31.5109 4.99518 29.5735 5.87153C25.6563 11.5455 24.5976 17.0858 25.127 22.5519C27.7283 24.4086 30.239 25.5375 32.7058 26.2802C33.3107 25.4781 33.8552 24.6165 34.3241 23.7105C33.4317 23.3837 32.5848 22.9827 31.7681 22.5073C31.9798 22.3589 32.1916 22.1955 32.3882 22.0321C37.3187 24.2453 42.6591 24.2453 47.529 22.0321C47.7408 22.1955 47.9374 22.3589 48.1492 22.5073C47.3324 22.9827 46.4855 23.3837 45.5931 23.7105C46.062 24.6165 46.6065 25.4781 47.2114 26.2802C49.6767 25.5375 52.2025 24.4086 54.7902 22.5519C55.4405 16.2244 53.7602 10.7286 50.3724 5.87153ZM35.0047 19.1802C33.5225 19.1802 32.3125 17.8583 32.3125 16.2393C32.3125 14.6203 33.4922 13.2982 35.0047 13.2982C36.5019 13.2982 37.727 14.6203 37.6967 16.2393C37.6967 17.8583 36.5019 19.1802 35.0047 19.1802ZM44.9429 19.1802C43.4606 19.1802 42.2491 17.8583 42.2491 16.2393C42.2491 14.6203 43.4304 13.2982 44.9429 13.2982C46.4401 13.2982 47.6652 14.6203 47.6349 16.2393C47.6349 17.8583 46.4553 19.1802 44.9429 19.1802Z"
            fill="white"
            fillOpacity="0.6"
          />
          <path
            d="M65.2712 8.66333H71.7006C73.2433 8.66333 74.5591 8.90095 75.6329 9.37629C76.7067 9.85162 77.5083 10.5052 78.0377 11.3518C78.567 12.1984 78.8392 13.1639 78.8392 14.2631C78.8392 15.3325 78.5671 16.298 78.0075 17.1743C77.4478 18.0358 76.6009 18.7339 75.4666 19.2389C74.3323 19.744 72.9257 19.9965 71.2469 19.9965H65.2712V8.66333ZM71.1713 17.1149C72.2148 17.1149 73.0164 16.8624 73.576 16.3426C74.1357 15.8375 74.423 15.1245 74.423 14.2482C74.423 13.4312 74.1659 12.7777 73.6668 12.2876C73.1677 11.7974 72.4115 11.5449 71.3981 11.5449H69.3866V17.1149H71.1713Z"
            fill="white"
            fillOpacity="0.6"
          />
          <path
            d="M88.8531 19.9825C87.9607 19.7597 87.1592 19.4329 86.4483 18.9873V16.2988C86.9928 16.7147 87.7036 17.0415 88.6111 17.3089C89.5185 17.5762 90.3957 17.7099 91.2427 17.7099C91.6359 17.7099 91.9384 17.6654 92.135 17.5614C92.3316 17.4574 92.4375 17.3386 92.4375 17.19C92.4375 17.0266 92.377 16.8929 92.2711 16.789C92.1653 16.685 91.9535 16.5959 91.6359 16.5067L89.6546 16.0761C88.5203 15.8235 87.7187 15.4522 87.2347 15.0066C86.7508 14.5609 86.5239 13.952 86.5239 13.2093C86.5239 12.5854 86.7357 12.0359 87.1439 11.5754C87.5674 11.115 88.1573 10.7585 88.9287 10.5059C89.7 10.2535 90.5923 10.1198 91.6359 10.1198C92.5585 10.1198 93.4054 10.2089 94.1768 10.4169C94.9481 10.6099 95.5833 10.8624 96.0824 11.1595V13.6995C95.5682 13.4024 94.9633 13.1647 94.2978 12.9865C93.6172 12.8082 92.9215 12.7191 92.2106 12.7191C91.1821 12.7191 90.668 12.8974 90.668 13.239C90.668 13.4024 90.7436 13.5212 90.91 13.6104C91.0763 13.6995 91.3636 13.7738 91.7871 13.8629L93.4357 14.16C94.5095 14.3381 95.3111 14.6649 95.8404 15.1254C96.3698 15.5859 96.6269 16.2542 96.6269 17.1603C96.6269 18.1407 96.1883 18.9279 95.3111 19.4923C94.4339 20.0716 93.1937 20.3538 91.5905 20.3538C90.6528 20.3241 89.7453 20.2052 88.8531 19.9825Z"
            fill="white"
            fillOpacity="0.6"
          />
          <path
            d="M100.712 19.6411C99.7742 19.1807 99.0483 18.5717 98.5794 17.7993C98.0954 17.0269 97.8685 16.1506 97.8685 15.1702C97.8685 14.2048 98.1105 13.3284 98.6097 12.5709C99.1088 11.7985 99.8347 11.2044 100.788 10.7588C101.74 10.3281 102.89 10.1053 104.221 10.1053C105.869 10.1053 107.231 10.4469 108.319 11.1301V14.086C107.941 13.8335 107.488 13.6106 106.973 13.4621C106.459 13.2987 105.915 13.2244 105.34 13.2244C104.312 13.2244 103.525 13.4027 102.935 13.774C102.36 14.1454 102.073 14.6207 102.073 15.2148C102.073 15.7941 102.345 16.2694 102.92 16.6408C103.48 17.0121 104.296 17.2052 105.355 17.2052C105.9 17.2052 106.444 17.1309 106.973 16.9675C107.503 16.8041 107.972 16.6259 108.35 16.3883V19.2549C107.14 19.9679 105.733 20.3244 104.145 20.3244C102.799 20.3244 101.665 20.0868 100.712 19.6411Z"
            fill="white"
            fillOpacity="0.6"
          />
          <path
            d="M112.631 19.6411C111.679 19.1807 110.953 18.5717 110.454 17.7845C109.954 16.9972 109.697 16.1209 109.697 15.1405C109.697 14.1751 109.954 13.2987 110.454 12.5412C110.953 11.7837 111.679 11.1895 112.616 10.7588C113.554 10.3281 114.688 10.1053 115.99 10.1053C117.291 10.1053 118.425 10.3132 119.363 10.7588C120.301 11.1895 121.027 11.7837 121.526 12.5412C122.025 13.2987 122.267 14.1602 122.267 15.1405C122.267 16.106 122.025 16.9972 121.526 17.7845C121.027 18.5717 120.316 19.1955 119.363 19.6411C118.41 20.0868 117.291 20.3244 115.99 20.3244C114.703 20.3244 113.584 20.0868 112.631 19.6411ZM117.639 16.7744C118.032 16.3883 118.244 15.8535 118.244 15.2148C118.244 14.5613 118.047 14.0563 117.639 13.6701C117.231 13.2839 116.686 13.0907 116.006 13.0907C115.295 13.0907 114.749 13.2839 114.34 13.6701C113.947 14.0563 113.735 14.5613 113.735 15.2148C113.735 15.8684 113.932 16.3883 114.34 16.7744C114.749 17.1755 115.295 17.3686 116.006 17.3686C116.686 17.3537 117.246 17.1606 117.639 16.7744Z"
            fill="white"
            fillOpacity="0.6"
          />
          <path
            d="M132.386 10.6988V14.1895C131.962 13.9221 131.418 13.7884 130.752 13.7884C129.875 13.7884 129.194 14.0558 128.725 14.5756C128.256 15.0955 128.014 15.9125 128.014 17.0116V19.9823H123.976V10.5355H127.939V13.5507C128.151 12.4515 128.514 11.6347 128.998 11.1148C129.482 10.5949 130.117 10.3127 130.888 10.3127C131.462 10.3127 131.962 10.4464 132.386 10.6988Z"
            fill="white"
            fillOpacity="0.6"
          />
          <path
            d="M146 8.33704V19.997H141.962V17.8729C141.614 18.6751 141.1 19.2841 140.404 19.6999C139.707 20.1158 138.844 20.3238 137.816 20.3238C136.908 20.3238 136.107 20.101 135.426 19.6702C134.746 19.2395 134.217 18.6305 133.854 17.8729C133.491 17.1006 133.31 16.2391 133.31 15.2885C133.294 14.2933 133.491 13.4021 133.899 12.6148C134.292 11.8277 134.867 11.2186 135.593 10.773C136.319 10.3274 137.15 10.1046 138.088 10.1046C140.01 10.1046 141.297 10.9216 141.962 12.5703V8.33704H146ZM141.357 16.6995C141.765 16.3133 141.977 15.7934 141.977 15.1697C141.977 14.5606 141.781 14.0705 141.372 13.6992C140.964 13.3278 140.419 13.1347 139.737 13.1347C139.056 13.1347 138.512 13.3278 138.104 13.7141C137.695 14.1002 137.499 14.5903 137.499 15.2142C137.499 15.838 137.695 16.3282 138.104 16.7144C138.512 17.1006 139.042 17.2937 139.722 17.2937C140.404 17.2937 140.948 17.1006 141.357 16.6995Z"
            fill="white"
            fillOpacity="0.6"
          />
          <path
            d="M82.5614 11.1004C83.7213 11.1004 84.6636 10.269 84.6636 9.24375C84.6636 8.21828 83.7213 7.38708 82.5614 7.38708C81.3998 7.38708 80.4591 8.21828 80.4591 9.24375C80.4591 10.269 81.3998 11.1004 82.5614 11.1004Z"
            fill="white"
            fillOpacity="0.6"
          />
          <path
            d="M84.6636 12.3768C83.378 12.9263 81.7749 12.9412 80.4591 12.3768V19.9966H84.6636V12.3768Z"
            fill="white"
            fillOpacity="0.6"
          />
        </svg>
        <svg
          width="96"
          height="18"
          viewBox="0 0 96 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <mask
            id="mask0_1_60"
            className="mask-type-luminance"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="96"
            height="18"
          >
            <path d="M96 0H0V17.28H96V0Z" fill="white" fillOpacity="0.8" />
          </mask>
          <g mask="url(#mask0_1_60)">
            <path
              d="M89.42 8.40624C90.032 8.26624 90.671 8.30914 91.258 8.52974C91.845 8.75024 92.354 9.13864 92.722 9.64654L87.007 10.9392C87.205 9.72964 88.127 8.69854 89.42 8.40624ZM92.754 13.163C92.302 13.8171 91.62 14.2764 90.844 14.4489C89.542 14.7437 88.243 14.2041 87.528 13.1885L93.26 11.8915L94.193 11.6803L95.979 11.2766C95.968 10.893 95.918 10.5115 95.83 10.1381C95.104 7.05364 91.963 5.13074 88.816 5.84254C85.67 6.55494 83.707 9.63264 84.434 12.7166C85.16 15.8011 88.3 17.7245 91.447 17.0126C93.302 16.5926 94.744 15.3518 95.468 13.7721L92.754 13.163ZM79.265 16.8566V8.67934H77.5V5.89344H79.265V2.05873H82.262V5.89344H84.513V8.67934H82.262V16.8566H79.265ZM73.54 16.8566H76.434V5.89344H73.54V16.8566ZM73.163 2.04721C73.163 1.03249 73.963 0.27121 74.999 0.27121C76.034 0.27121 76.811 1.03249 76.811 2.04721C76.811 3.06241 76.034 3.84625 74.999 3.84625C73.963 3.84625 73.163 3.06241 73.163 2.04721ZM72.532 5.92414C71.052 6.00094 70.18 6.22804 69.292 6.87124V5.89344H66.399V16.8566H69.292V11.4806C69.292 9.78914 69.704 8.82674 72.532 8.73214V5.92414ZM56.4035 11.5473C56.4755 13.1472 57.868 14.4888 59.5725 14.4888C61.3015 14.4888 62.7179 13.0766 62.7179 11.4062C62.7179 9.75894 61.3015 8.34724 59.5725 8.34724C57.8685 8.34724 56.4755 9.71184 56.4035 11.2886V11.5473ZM53.5811 16.8566V0.66241L56.4755 0.00769043V6.70944C57.3698 5.99424 58.4291 5.69424 59.5821 5.69424C62.8768 5.69424 65.512 8.23154 65.512 11.4149C65.512 14.5747 62.8773 17.1581 59.5821 17.1581C58.4291 17.1581 57.3698 16.8585 56.4755 16.1433V16.8571L53.5811 16.8566ZM47.4203 16.8566V8.62324H45.6554V5.89344H47.4203V2.05585L50.4175 1.37761V5.89344H52.6687V8.62324H50.4175V16.8566H47.4203ZM42.1163 16.8566V10.9992C42.1163 8.87714 40.9629 8.41584 39.8095 8.41584C38.6565 8.41584 37.5035 8.85414 37.5035 10.9531V16.8566H34.6091V5.89344H37.5035V6.70894C38.1386 6.24774 38.9152 5.69374 40.4455 5.69374C42.8925 5.69374 45.0107 7.10114 45.0107 10.5379V16.8566H42.1163ZM27.2791 8.40624C28.5722 8.11344 29.8624 8.64384 30.5805 9.64654L24.8666 10.9392C25.0634 9.72964 25.9864 8.69854 27.2791 8.40624ZM30.6127 13.163C30.1607 13.8171 29.4784 14.2764 28.7023 14.4489C28.0869 14.5899 27.4436 14.5454 26.8536 14.321C26.2635 14.0967 25.7532 13.7026 25.3869 13.1885L31.1191 11.8915L32.0527 11.6803L33.8378 11.2766C33.827 10.893 33.7771 10.5115 33.689 10.1381C32.9623 7.05364 29.8221 5.13074 26.6752 5.84254C23.5283 6.55494 21.5661 9.63264 22.2928 12.7166C23.0195 15.8011 26.1592 17.7245 29.3066 17.0126C31.1608 16.5926 32.6032 15.3518 33.3266 13.7721L30.6127 13.163ZM15.4744 16.8566L10.9792 5.89344H14.1328L16.9807 13.3286L19.8515 5.89344H23.0051L18.5104 16.8566H15.4744ZM5.3042 8.40334C5.9155 8.26334 6.5546 8.30624 7.1417 8.52674C7.7289 8.74734 8.23819 9.13574 8.60609 9.64374L2.8917 10.9368C3.0885 9.72724 4.0115 8.69614 5.3042 8.40334ZM8.63779 13.1601C8.18589 13.8144 7.5036 14.2739 6.7274 14.4465C5.4266 14.7408 4.1277 14.2017 3.412 13.1861L9.1442 11.8891L10.0778 11.6779L11.8629 11.2737C11.852 10.8903 11.8022 10.509 11.7141 10.1357C10.9874 7.05124 7.84769 5.12784 4.70029 5.83974C1.55349 6.55204 -0.407802 9.63024 0.317898 12.7147C1.0447 15.7992 4.1848 17.7221 7.3317 17.0102C9.1859 16.5907 10.6283 15.3494 11.3522 13.7702L8.63779 13.1601Z"
              fill="white"
              fillOpacity="0.8"
            />
          </g>
        </svg>
        <svg
          width="170"
          height="30"
          viewBox="0 0 170 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M115.645 12.6572C115.775 12.2809 116.04 11.8593 116 11.5525C115.889 10.6993 114.157 10.3191 112.99 10.359C112.441 10.3775 111.632 10.5474 111.176 10.8015C110.94 10.9315 110.527 11.2977 110.511 11.5081C110.486 11.878 110.945 11.9906 110.866 12.5246C109.975 12.5015 109.214 12.3472 108.698 11.9502C108.437 10.2213 107.92 8.74783 106.928 7.7512C104.286 8.46151 101.951 8.08827 100.156 6.86732C99.3153 6.2964 98.6267 5.54489 97.8552 4.87817C97.0671 4.19821 96.2603 3.42669 95.4654 2.97819C95.1529 2.80065 94.7025 2.60469 94.4028 2.53619C93.1443 2.24668 91.9736 2.69889 90.9966 2.88942C87.7471 3.52314 83.7932 3.55017 80.4192 3.02205C79.0603 2.80966 77.7258 2.46411 76.3924 2.40303C74.7238 2.32711 73.4921 3.70784 72.5855 4.61305C70.448 6.74874 67.501 8.93597 63.1594 7.61791C62.2844 8.77804 61.6977 10.2257 61.1242 11.685C60.4789 11.8819 59.7814 12.2583 59.0878 12.2597C59.8393 11.0828 58.2562 10.4592 57.0964 10.359C55.791 10.247 54.091 10.6291 53.999 11.5525C53.9597 11.9462 54.268 12.5079 54.3976 13.0555C54.7678 14.6273 54.7002 16.5063 54.1317 17.7848C54.5716 18.7409 55.6052 19.3045 57.0083 19.1546C56.7464 19.6054 56.3771 20.2824 56.4328 21.0997C56.5572 22.9141 58.0338 23.0845 59.4868 23.7512C60.836 24.3707 62.0218 25.2657 62.7611 26.2712C62.9948 26.5886 63.2135 27.2757 63.5582 27.3761C63.8203 27.4542 64.378 27.2958 64.62 27.2006C65.024 27.0382 66.4261 26.1748 66.3906 25.6975C66.3752 25.5032 65.8965 25.1646 65.6372 24.8566C65.3824 24.5529 64.9738 24.1893 64.9745 23.9287C64.9745 23.6102 65.6951 22.9216 65.8148 22.824C66.2741 22.4481 67.4638 21.7453 68.2045 21.6306C69.7802 21.3865 70.5813 22.1986 71.5681 22.6913C72.8198 23.3154 74.5614 23.1218 75.5067 22.3376C76.0523 21.8852 76.3676 21.2436 76.9228 20.8781C77.1937 20.7014 77.5194 20.5077 77.839 20.3462C78.1543 20.1873 78.4522 20.0567 78.7817 19.9499C79.2951 19.7851 79.9121 19.6853 80.7355 19.6307C81.0854 19.6069 80.9583 19.0798 81.2601 18.8451C81.6 18.5805 82.1673 18.5246 82.5431 18.5362C83.5083 18.5645 84.2759 19.2516 84.9305 19.7819C85.6714 19.0123 87.2703 18.0504 88.7381 18.8013C88.7671 19.166 88.9439 19.4712 89.1525 19.5888C89.5553 19.6552 89.9983 19.6429 90.5081 19.7298C91.8701 19.9621 93.0883 20.9921 93.9608 21.7635C94.7103 22.4244 95.4837 23.1716 96.9693 22.824C98.4932 22.4662 99.48 21.2534 101.484 21.3211C102.833 21.3671 103.345 22.0918 104.007 22.824C104.427 23.29 104.884 23.7171 105.201 24.1944C104.755 24.8115 103.829 25.1836 103.785 25.5649C103.763 25.9033 104.264 26.5809 104.494 26.8453C104.733 27.1213 105.336 27.6392 105.689 27.5976C105.887 27.573 106.198 27.1509 106.44 26.8897C107.16 26.117 108.027 25.2773 108.875 24.8129C109.443 24.5019 110.09 24.2619 110.69 23.9724C111.328 23.6631 112.065 23.4543 112.548 23.1327C113.477 22.5123 113.88 20.4363 113.122 19.5523C113.909 19.4774 114.908 18.9756 115.38 18.4484C115.548 18.26 115.807 17.9116 115.822 17.6959C115.84 17.4584 115.56 16.8858 115.513 16.6355C115.266 15.3334 115.294 13.6777 115.645 12.6572ZM91.8806 3.24265C91.9332 3.31155 91.5859 3.4569 91.4416 3.60171C91.0855 3.9568 90.648 4.57449 90.6329 5.28811C90.6058 6.51316 91.4481 7.36246 92.202 7.92424C89.9901 7.42619 87.5322 6.86521 85.1382 6.9031C82.4318 6.94616 80.6917 7.16504 78.3368 7.75822C79.1741 7.11482 79.6934 6.21982 79.4309 4.95608C79.2404 4.03736 78.5751 3.50711 77.8962 3.02205C82.2202 3.87386 87.3102 4.0579 91.8806 3.24265ZM54.4861 11.7294C54.4548 11.3645 55.1243 10.8538 55.6797 10.7123C56.951 10.391 58.3254 10.8773 58.8228 11.4637C58.7391 12.0318 57.5237 12.1418 57.3176 11.5969C57.3789 11.2655 57.8074 11.5299 57.893 11.5081C57.5061 10.6124 54.21 11.1844 55.6797 12.3037C57.1056 13.3894 60.1591 12.6991 61.6551 11.9502C61.9266 10.514 62.5674 9.21885 63.3807 8.19281C67.6247 9.27357 70.8843 7.06342 73.0726 4.87817C74.205 3.74719 75.8058 2.31042 77.9401 3.37528C78.5217 3.66597 79.2018 4.40145 79.2687 5.23233C79.3555 6.32277 78.4285 7.69383 77.3212 7.92808C76.5677 8.08827 75.7898 7.70549 75.5511 7.00035C75.304 6.27056 75.7267 4.89951 76.7456 5.14396C76.9476 5.19166 77.1931 5.44698 77.0554 5.76298C76.7774 6.10402 76.5619 6.033 76.4361 5.71859C75.6287 6.23267 76.2345 7.55431 77.4086 7.30973C78.164 7.15219 78.9322 5.88209 78.5603 4.83392C78.2708 4.01735 77.2026 3.27087 76.0381 3.50778C74.5441 3.81212 73.3062 5.42193 72.099 6.33747C69.8895 8.01168 67.314 9.44846 63.6908 8.72385C62.6646 9.44846 62.4312 11.01 62.1418 12.3477C61.3275 12.6732 60.3965 13.0208 59.221 13.2322C58.0963 13.4346 56.6785 13.4962 55.8575 13.0555C55.5979 12.9158 54.522 12.1463 54.4861 11.7294ZM57.3176 11.9502C57.5734 12.1655 58.3029 12.1411 58.7339 11.9942C58.7262 12.2962 58.5791 12.3407 58.5878 12.6591C58.1085 12.735 57.5693 12.8091 57.2235 12.6263C57.2657 12.4038 57.3229 12.2204 57.3176 11.9502ZM77.1879 5.85108C77.2942 5.59179 77.3476 5.31647 77.0554 5.18834C77.4724 5.09639 78.1119 5.074 78.4812 5.17615C78.5591 5.4226 78.5431 5.73078 78.4277 5.85108C77.987 5.80935 77.5127 5.91866 77.1879 5.85108ZM54.9281 16.8131C55.0285 15.9655 55.145 15.2239 55.0606 14.2044C57.3641 15.9554 61.5245 14.6248 63.6021 13.3643C63.6767 12.0832 63.9708 11.0217 64.5312 10.2263C69.8228 11.1245 72.875 8.14206 75.4629 5.76298C75.4134 5.96185 75.3562 6.03963 75.3253 6.32343C75.1431 7.96611 76.7105 8.51941 78.1178 8.06058C79.7228 7.66945 81.4003 7.27448 83.5611 7.17657C85.8338 7.07428 87.7626 7.28336 89.7565 7.66229C91.6386 8.02136 95.0976 9.29278 94.8801 6.05632C95.0597 6.18762 95.1381 6.28673 95.2379 6.3755C95.5654 6.66315 95.9424 6.98869 96.3066 7.30973C98.3058 9.34936 101.697 11.142 105.466 10.4477C106.029 11.2108 106.308 12.2595 106.352 13.5418C108.295 14.9027 112.405 16.2611 114.937 14.5579C114.788 15.1533 115.09 16.1614 115.064 16.6331C114.801 17.0802 114.309 17.2719 113.828 17.4474C112.502 17.829 111.237 17.0937 110.201 16.7681C109.859 17.1765 109.671 17.7416 109.362 18.1831C109.409 18.41 109.622 18.511 109.568 18.6978C107.149 18.0973 107.217 21.3453 106.307 22.6468C105.881 22.1437 105.667 21.7383 104.919 21.0487C104.824 20.9734 103.968 20.341 103.54 20.1568C103.046 19.8948 102.059 19.6648 101.926 19.641C100.641 19.4151 99.2933 19.7268 98.2981 20.1719C97.6134 20.4767 96.8583 20.9286 96.3066 20.5689C97.3264 19.9524 97.1501 18.0915 95.7895 17.7958C95.2656 17.683 94.6717 17.6915 94.1815 18.0062C93.271 18.0312 92.2639 17.7493 91.5267 17.4753C90.6579 17.1522 90.2392 16.7526 89.5358 17.1212C88.3006 16.3208 85.7615 16.3891 84.7996 17.3872C83.848 16.5385 81.5363 16.1481 80.3748 17.0775C79.4501 16.7643 78.6614 17.4147 77.8076 17.6959C77.3294 17.8542 76.6278 17.8999 75.9937 17.8736C75.5002 17.8522 74.9978 17.6051 74.4887 17.6528C73.2206 17.7686 72.0277 19.5103 73.4657 20.5812C73.4413 20.7052 73.0533 20.774 72.94 20.7348C72.1512 20.536 71.3649 19.946 70.506 19.7298C69.2065 19.4029 67.5167 19.6057 66.3906 20.1281C65.2768 20.6422 64.4353 21.4701 63.6908 22.205C62.5005 21.2539 62.8145 17.7242 60.1501 18.7574C60.0072 18.6469 60.4133 18.3503 60.5047 18.1831C60.206 17.7148 59.9494 17.2043 59.6637 16.7236C58.474 17.2777 56.1094 17.6271 54.9281 16.8131ZM92.9424 5.80736C92.4576 5.8903 91.8888 5.87626 91.6398 5.77252C91.5704 5.4907 91.5652 5.40007 91.6398 5.22054C91.8714 5.07122 92.7264 5.13111 92.9376 5.12024C92.8103 5.29606 92.7046 5.63114 92.9424 5.80736ZM109.538 21.0114C109.728 21.355 110.035 21.7587 110.467 21.7186C110.004 22.1851 109.398 22.5453 108.919 21.8072C109.072 21.4896 109.333 21.2776 109.538 21.0114ZM94.9791 19.3315C94.7882 19.444 94.709 19.6526 94.7129 19.9499C94.5198 19.9369 94.3834 19.8403 94.1942 19.8237C94.148 19.4684 94.2675 19.1904 94.3957 19.1191C94.678 19.1179 94.7475 19.2825 94.9791 19.3315ZM75.4639 19.02C75.6422 19.1063 75.6804 19.4917 75.6527 19.6821C75.4905 19.7851 75.2859 19.8623 75.0636 19.906C75.0325 19.5315 74.9971 19.4326 74.8427 19.1996C75.0852 19.1617 75.2828 19.1191 75.4639 19.02ZM72.6279 20.6957C72.6788 20.7078 72.7324 20.7181 72.7856 20.7258C72.7347 20.7199 72.6828 20.7091 72.6279 20.6957ZM56.8757 20.9233C56.8944 19.7111 57.8878 18.576 58.8228 18.3149C58.373 19.0569 56.9446 20.4942 57.6717 21.7186C58.4648 23.0549 61.0115 22.0666 61.3887 20.835C61.9723 18.9346 59.1289 19.3972 59.3093 20.7463C59.5254 20.9812 59.9448 20.4021 60.1501 20.7463C60.2518 21.3445 59.0705 21.6258 58.6458 21.1878C58.6169 20.4189 59.0705 19.6151 59.5751 19.1996C60.3561 18.5543 61.9905 18.4539 62.1418 19.7737C62.3168 21.3077 60.872 22.636 59.3979 22.824C57.9467 23.0092 56.8551 22.2268 56.8757 20.9233ZM60.6372 21.4972C60.302 22.1437 59.342 22.1877 59.0435 21.4972C59.5254 21.5718 60.0903 21.4102 60.2396 21.0114C60.4738 21.072 60.5237 21.3164 60.6372 21.4972ZM65.0175 24.3702C65.2595 24.7053 65.9975 25.3511 65.9918 25.6975C65.9853 26.0713 64.824 26.7861 64.5312 26.8897C64.34 26.9578 63.8704 27.0539 63.7347 27.0223C63.4779 26.9635 63.0339 26.2508 62.8049 25.9619C62.4883 25.5624 62.2631 25.1813 61.9202 24.8566C60.9718 23.9583 59.8442 23.5151 58.6734 23.0189C59.5833 23.0845 60.4898 22.8552 61.1892 22.2927C61.7317 21.8538 62.386 20.835 62.3158 20.0984C62.3873 20.0861 62.3507 20.0811 62.4077 20.0832C62.8937 21.8793 64.0106 22.9733 65.0175 24.3702ZM71.7272 22.3972C72.0424 22.3696 72.3121 22.3871 72.5855 22.3825C74.4042 22.3446 75.9809 21.2656 75.8167 19.3764C75.766 18.7948 75.2453 18.3068 74.622 18.3598C74.1677 18.3985 73.3242 19.0675 73.6472 19.686C73.7437 19.8688 73.9424 19.9247 74.0906 19.906C74.499 19.8546 74.2427 19.4968 74.4887 19.287C74.5538 19.2633 74.6303 19.2555 74.6767 19.2757C74.9458 19.3958 74.9559 19.7792 74.7982 20.0926C74.6766 20.3378 74.4405 20.5347 74.2231 20.5689C73.6684 20.657 73.2913 20.3191 73.1125 19.9352C72.5218 18.0143 75.1521 17.1606 76.1266 18.4484C77.5752 20.8275 74.0769 23.7587 71.7272 22.3972ZM80.6625 19.448C80.2964 19.4846 80.0074 19.448 79.799 19.4642C78.3963 19.5778 77.3654 20.3727 76.3924 20.8781C76.8197 19.8019 76.6191 18.7402 76.0381 18.0504C76.6017 18.0227 77.0374 18.0331 77.5425 17.9173C78.4201 17.716 79.0995 17.0338 79.9321 17.1658C80.3385 17.2308 80.7099 17.4115 80.8612 17.7848C81.0285 18.3039 80.9371 19.3212 80.6625 19.448ZM88.7831 18.4924C87.2369 17.8852 85.7005 18.6237 84.8884 19.4203C84.1594 18.5819 82.5044 17.8561 81.127 18.5805V18.1831C82.2883 17.6889 83.5983 17.9353 84.4899 18.4924C84.6034 18.5628 84.8685 18.845 84.8884 18.8451C85.0454 18.854 85.6843 18.2383 85.9945 18.1389C86.5818 17.9505 87.1372 17.8871 87.6764 17.9173C88.0883 17.9411 88.8785 17.95 88.7831 18.4924ZM89.3319 19.455C89.0179 19.3431 88.8732 18.7556 88.9601 18.0943C89.1525 17.4853 89.561 17.1277 90.1098 17.1212C90.4238 17.1182 90.8702 17.407 91.2604 17.564C92.0773 17.8909 93.0347 18.1766 94.0372 18.1335C93.6434 18.5695 93.2942 19.0039 93.2785 19.7227C93.2735 19.9776 93.2285 20.3435 93.4544 21.088C92.2896 20.1709 91.2282 19.3611 89.3319 19.455ZM95.7749 22.6468C94.8815 22.4988 93.7684 21.5771 93.5618 20.7899C93.2285 19.6928 93.6872 18.4848 94.4028 18.0943C94.9921 17.8105 95.5654 17.831 96.1729 18.1389C97.1585 18.6366 96.9216 20.3108 95.909 20.5257C95.4793 20.6157 94.9008 20.3727 94.8464 19.9499C94.7977 19.5843 95.0307 19.2838 95.4654 19.4642C95.6269 19.6389 95.3443 19.6377 95.3769 19.8186C95.5798 20.0977 96.0621 19.9763 96.2629 19.7737C96.7648 18.8657 95.2705 18.0825 94.5364 18.6693C93.6441 19.3803 94.135 21.043 94.8464 21.6748C95.4489 22.1174 96.0428 22.2701 96.7493 22.2496C97.9171 22.2153 98.6634 21.375 99.8017 21.2771C98.594 21.79 97.4427 22.9237 95.7749 22.6468ZM107.989 24.9892C107.193 25.7709 106.379 26.5572 105.622 27.3773C104.801 27.0337 104.408 26.5295 104.054 25.7214C104.183 25.4034 104.663 25.009 104.905 24.8268C106.328 23.7492 106.917 22.4025 107.454 20.5207C107.465 20.8376 107.454 21.0141 107.527 21.1743C108.035 22.5535 109.173 23.5206 110.954 23.4827C109.841 24.0464 108.822 24.172 107.989 24.9892ZM111.795 23.0002C109.906 23.7183 107.843 22.3219 107.635 20.6139C107.508 19.5611 108.252 18.6494 109.406 18.8013C110.416 18.9351 111.351 20.0335 111.176 21.0114C111.047 21.735 109.762 21.8576 109.716 20.835C109.951 20.6794 110.011 21.0251 110.335 20.9233C110.779 20.0919 109.575 19.2846 108.698 19.686C107.844 20.0759 108.403 21.539 108.919 22.0278C109.976 23.0291 112.004 22.82 112.503 21.5859C112.799 20.3054 112.08 19.4642 111.53 18.7574C112.212 19.0998 112.544 19.2724 112.814 19.7737C113.372 20.8185 113.098 22.5056 111.795 23.0002ZM115.026 12.6132C114.722 12.8206 114.143 13.0632 113.743 13.1884C111.809 13.789 109.278 13.2581 107.857 12.4365C107.676 11.1105 107.387 9.67953 106.617 8.81169C104.717 9.21302 102.711 9.09841 101.131 8.45833C100.552 8.22407 100.106 7.78724 99.4922 7.44222C98.879 7.09747 98.3933 6.78597 97.9441 6.38133C97.4839 5.96821 97.0581 5.57192 96.6161 5.14396C95.7751 4.32872 94.5481 3.30453 93.2079 3.50778C92.2435 3.65432 91.2731 4.5623 91.4386 5.76298C91.563 6.66381 92.8205 7.90039 93.7394 7.26534C94.202 6.94563 94.4298 5.76483 93.7837 5.62982C93.3958 6.17596 93.1809 5.92528 93.031 5.80736C92.9029 5.63922 92.9119 5.26241 93.076 5.14396C94.8281 4.24445 95.3293 7.60691 93.5618 7.9718C91.9263 8.20857 90.5222 6.31575 90.907 4.83392C91.1548 3.87956 92.2762 2.83708 93.6512 2.97819C94.0514 3.01874 94.438 3.10631 94.8464 3.28704C96.8754 4.18469 98.3251 6.47978 100.599 7.70681C102.321 8.63653 104.229 8.74849 106.75 8.3257C106.801 8.3045 106.79 8.31669 106.839 8.37009C107.703 9.17831 108.209 10.4593 108.256 11.9502C108.242 12.158 107.992 12.1291 107.945 12.3037C108.127 12.3085 108.123 12.127 108.343 12.1714C109.655 12.8077 111.906 13.3703 113.61 12.7904C114.012 12.6536 114.872 12.1657 114.804 11.7294C114.682 10.9431 112.47 10.8736 112.149 11.4637C112.263 11.6149 112.622 11.5223 112.77 11.6407C112.484 12.286 111.271 11.9753 110.866 11.6407C110.976 11.0824 111.757 10.8065 112.372 10.669C113.259 10.4683 114.399 10.6181 115.026 10.9778C115.255 11.1093 115.73 11.447 115.734 11.7294C115.738 11.9908 115.246 12.463 115.026 12.6132ZM112.665 12.8032C112.307 12.8554 111.715 12.8863 111.363 12.8032C111.3 12.526 111.184 12.3246 111.132 12.0383C111.593 12.2583 112.23 12.2448 112.68 12.0383C112.657 12.2962 112.644 12.5015 112.665 12.8032Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M88.2197 9.57593C88.0721 9.71611 87.921 9.87762 87.7549 9.99541C87.6056 10.1008 87.4462 10.1891 87.3008 10.2907C87.3458 10.3873 87.2925 10.3371 87.4371 10.4496C87.6238 10.5937 87.524 11.2983 87.5127 11.5815C87.501 11.864 87.4254 11.7353 87.4142 11.7525C87.3458 11.7191 86.5192 10.4863 86.4713 10.3241C86.4368 10.2096 86.5409 10.1466 86.5975 10.0977C86.6195 10.077 86.7668 9.99541 86.665 9.96228C86.4046 9.90465 85.3691 9.82621 85.0873 9.82621C85.0828 9.8441 85.0063 9.8706 85.0648 9.90465C85.2454 10.0327 85.4368 10.2657 85.4271 10.3918C85.3916 10.9244 85.3531 12.8 85.1555 12.9994C85.1113 13.0446 84.9264 13.0775 84.8821 13.1244C84.8538 13.1564 84.8769 13.1816 84.8712 13.204C85.1378 13.3703 85.5995 14.0386 85.6895 14.2922C85.727 14.2922 85.7804 14.3024 85.8034 14.247C85.9644 12.45 86.0525 11.1735 86.0525 11.1735C86.0525 11.1735 86.0744 11.0499 86.1426 11.1408C86.1999 11.1735 87.2345 12.6868 87.3579 12.8978C87.4591 13.0728 87.1297 13.2942 86.9714 13.374C86.9263 13.4189 87.0164 13.4531 87.0164 13.4416C88.1856 13.4189 90.0977 13.7067 91.7841 13.8841C91.8795 13.8938 92.023 13.9068 92.0679 13.9068C92.113 13.9068 92.1562 13.8302 92.1351 13.7935C91.9545 13.473 91.6131 12.9994 91.4669 12.8077C91.3865 12.7383 91.373 12.8181 91.3639 12.8289C91.2874 12.9339 91.2277 13.1359 91.1595 13.1582C91.1034 13.204 89.8029 13.0348 89.7297 12.9769C89.7013 12.8843 89.7644 12.3078 89.8431 12.2512C89.922 12.1947 90.0108 12.2369 90.036 12.2402C90.3317 12.2621 90.5719 12.2679 90.7503 12.3986C90.8421 12.4642 90.8936 12.5627 90.9441 12.6702C90.9747 12.6622 91.0106 12.7144 91.0326 12.6347C91.1125 12.454 91.1663 11.6901 91.1716 11.4463C91.1729 11.3748 91.1034 11.3556 91.1034 11.3556C91.1034 11.3556 90.9322 11.56 90.7961 11.6059C90.7173 11.6509 90.036 11.7191 89.922 11.5486C89.866 11.3784 89.9548 10.8543 90.0245 10.8112C90.0816 10.7771 91.0441 10.9007 91.2849 10.9586C91.4675 11.0035 91.3742 11.3146 91.4892 11.3215C91.6033 11.3285 92.3393 10.6645 92.4312 10.5731C92.4648 10.5403 92.4193 10.4496 92.3631 10.4496C92.0795 10.404 89.1957 10.0404 89.0264 10.0632C88.9588 10.0861 89.0038 10.1538 89.0038 10.1538C89.0038 10.1538 89.2529 10.3763 89.2529 10.5505C89.2298 10.8453 89.1919 12.302 88.9808 13.0561C88.9428 13.1886 88.6049 13.4609 88.3907 13.4074C88.2867 13.3817 88.1295 13.1582 88.0948 12.9994C88.1063 12.7276 88.2998 9.62151 88.2998 9.62151C88.2998 9.62151 88.2542 9.59514 88.2197 9.57593Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M92.6354 10.4824C92.6237 10.5103 92.5903 10.5049 92.6013 10.5725C92.6127 10.6412 92.8046 10.7442 92.9409 11.129C92.9866 11.3445 93.2609 13.3231 93.2594 13.5432C93.2581 13.8146 93.2376 13.8153 93.1116 13.8841C92.9866 13.952 92.9531 13.9061 92.9307 14.0315C93.3394 14.1101 94.3944 14.3486 94.7239 14.4162C94.8262 14.2573 94.4967 14.2349 94.5984 13.8841C94.6557 13.7819 95.711 12.2171 95.8139 12.1264C95.9162 12.0355 96.313 12.0922 96.2783 12.0131C96.3807 11.9674 96.1116 11.7301 96.0404 11.3902C95.9695 11.0499 95.9701 10.8202 95.9499 10.6412C95.9451 10.6406 95.8717 10.6703 95.859 10.6638C95.6112 11.0075 94.0998 13.3057 94.0998 13.3057C94.0998 13.3057 93.9981 13.3508 93.9981 13.2722C93.9639 13.0683 93.7022 11.2649 93.7361 11.106C93.7716 10.9354 93.9402 10.9167 94.0655 10.8228C94.0675 10.8202 94.0444 10.7892 94.0541 10.7545C93.8905 10.7023 93.1244 10.5557 92.6354 10.4824Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M67.6526 13.4416C67.2117 13.5927 66.9493 13.7458 66.3483 13.9859C66.3721 13.9762 66.3169 14.0328 66.3032 14.054C66.3528 14.1262 66.7568 14.1217 66.8585 14.2799C66.9601 14.4387 67.7896 16.3557 67.8455 16.571C67.9028 16.7863 67.731 16.9121 67.6526 17.0808C67.6526 17.0808 67.5958 17.1716 67.6526 17.1599C67.7097 17.1496 68.9574 16.6613 69.0149 16.6162C69.0718 16.571 69.0024 16.5506 68.9812 16.5364C69.0081 16.5526 68.7225 16.5589 68.5391 16.3325C68.3906 16.151 67.5958 14.2277 67.5167 13.9859C67.5167 13.805 67.6188 13.6236 67.676 13.5329C67.7155 13.4685 67.7187 13.4177 67.6526 13.4416Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M65.8707 14.2922C65.8707 14.2922 65.753 14.3873 65.6893 14.4162C65.5041 14.5013 65.266 14.5076 65.0543 14.552C64.4396 14.6813 63.8864 14.9112 63.7365 15.5051C63.66 15.8099 63.714 16.0725 63.8389 16.2758C63.9617 16.4753 64.129 16.6315 64.3954 16.6844C64.8272 16.7687 65.2806 16.6374 65.6668 16.571C66.0097 16.5107 66.3538 16.4838 66.4273 16.7526C66.5522 17.2082 65.6958 17.6792 65.2692 17.4322C65.136 17.3556 65.0543 17.1599 64.9745 17.0355C64.9513 17.0236 64.9314 17.0409 64.9173 17.0355C64.9096 17.0473 64.703 17.6206 64.5879 18.4184C64.6129 18.4177 64.6013 18.4204 64.6586 18.4083C64.7158 18.3973 64.9577 18.2376 65.1443 18.2035C66.0317 18.0376 66.7446 17.9713 67.0862 17.2508C67.1872 17.0355 67.2049 16.6652 67.1087 16.423C66.9795 16.1035 66.7562 15.9251 66.2684 15.8338C65.8251 15.7437 65.576 16.0377 64.5768 15.9924C64.1234 15.6981 64.7789 15.2758 64.5879 15.4368C64.6751 15.3628 65.0079 15.193 65.1669 15.2111C65.3502 15.2297 65.5094 15.5154 65.564 15.585C65.6192 15.6543 65.6244 15.6042 65.6321 15.585C65.728 15.3519 65.9267 14.3153 65.9267 14.3153L65.8707 14.2922Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M77.9482 11.0499C78.416 11.0287 78.82 11.4254 78.562 11.8999C78.3741 12.2396 77.6258 12.4475 77.2559 12.1264C76.9864 11.8932 77.0887 11.4707 77.3241 11.2877C77.4708 11.1729 77.7082 11.0596 77.9482 11.0499ZM74.0317 11.8999C74.4364 11.864 74.7073 12.0253 74.7477 12.3644C74.7582 12.4615 74.7594 12.5768 74.7247 12.6597C74.6224 12.8992 74.2775 13.1008 73.975 13.1359C73.7814 13.1571 73.6376 13.0992 73.5215 13.0446C73.1476 12.8689 73.1651 12.3912 73.4532 12.1386C73.5839 12.0222 73.8155 11.9192 74.0317 11.8999ZM82.5782 10.0294C81.5565 10.1633 81.2285 10.2218 80.1616 10.3355C80.0477 10.404 80.2375 10.4835 80.2749 10.5172C80.3508 10.5845 80.4566 10.6985 80.4566 10.8453C80.4566 10.9927 80.4099 12.5042 80.298 13.1693C80.2717 13.3129 80.1563 13.5304 80.0361 13.5889C79.6701 13.769 79.3007 13.286 79.1739 13.1244C79.134 13.0734 78.8956 12.7937 78.889 12.7724C78.8528 12.6392 79.1604 12.3515 79.219 12.2513C79.6012 11.593 79.3309 10.9194 78.8104 10.6182C78.4881 10.4329 77.9785 10.3506 77.5165 10.4599C77.3093 10.5095 77.1279 10.6046 76.9264 10.6645C76.8628 10.561 76.8335 10.4431 76.79 10.3132C76.7797 10.2785 76.7418 10.2946 76.7334 10.2907C76.4529 10.698 76.2669 10.9271 75.9844 11.1408C75.9729 11.1477 75.9356 11.2179 75.9277 11.2198L75.9497 11.265C75.9908 11.3207 76.0837 11.3401 76.1434 11.3784C76.1993 11.4147 76.2816 11.4811 76.303 11.5486C76.3674 11.7577 76.6769 13.2827 76.7102 13.8953C76.4953 14.235 76.3185 14.3221 76.041 14.2807C75.6157 14.2156 74.9234 13.2227 75.0425 13.4756C75.1622 13.3173 75.323 13.1143 75.4053 12.9204C75.6494 12.3419 75.4235 11.7759 75.0538 11.503C74.6352 11.1941 73.93 11.1819 73.4082 11.4013C73.3226 11.436 73.082 11.6259 72.9881 11.6059C72.8874 11.5837 72.8916 11.3756 72.8402 11.2989C72.81 11.2481 72.7493 11.2423 72.739 11.2877C72.5794 11.4238 72.4927 11.8413 72.046 12.2172C72.0507 12.2261 72.046 12.2531 72.046 12.2628C72.1818 12.3225 72.3452 12.3677 72.4206 12.4899C72.512 12.6347 73.0106 14.4054 73.0448 14.7349C73.0601 14.8809 72.9006 15.0816 72.8175 15.1428C72.7795 15.1699 72.7204 15.2189 72.6412 15.2111C72.5627 15.1807 72.4769 15.1055 72.4206 15.0745C72.2636 14.9877 72.1117 14.9112 71.9554 14.825C71.8546 14.7695 71.7503 14.6923 71.6375 14.6435C71.4046 14.5417 71.5888 14.9568 71.4441 15.0624C71.3577 15.1268 70.2548 15.5308 70.1389 15.5051C70.1222 15.5012 70.0669 15.4529 70.0592 15.4368C69.9491 15.2079 69.8 14.8352 69.946 14.7451C70.029 14.6942 70.1358 14.6888 70.2298 14.6545C70.3513 14.6106 70.5193 14.516 70.695 14.5417C70.8554 14.5642 71.0642 14.7627 71.1041 14.666C70.9786 14.1405 70.8815 13.8739 70.729 13.5322C70.6973 13.4609 70.7167 13.4892 70.6499 13.4531C70.5238 13.7194 70.536 13.8212 70.1962 13.9974C70.1397 14.0258 69.7272 14.1572 69.6725 14.1442C69.5905 14.1235 69.429 13.6867 69.4123 13.5779C69.3855 13.4022 69.4826 13.3894 69.5882 13.3457C69.8585 13.2344 70.1447 13.1313 70.462 13.0562C70.5238 13.0413 70.6125 13.0059 70.695 13.0226C70.7766 13.038 70.8642 13.2427 70.9786 13.2601C71.0893 13.0874 71.2012 12.8895 71.2856 12.6938C71.3614 12.5157 71.4368 12.3539 71.4779 12.149C71.458 12.1386 71.4368 12.0994 71.4104 12.1039C71.2798 12.1264 71.1582 12.179 71.0693 12.2063C70.5353 12.3696 70.0194 12.5439 69.503 12.7158C69.0426 12.8701 68.5813 13.0134 68.1411 13.1925C68.1573 13.2227 68.1386 13.2427 68.1636 13.2601C68.2017 13.2858 68.2564 13.2788 68.3001 13.2943C68.4262 13.3398 68.5497 13.3969 68.6527 13.5432C68.755 13.6919 69.4145 15.612 69.4801 15.959C69.397 16.3408 69.197 16.2983 69.208 16.4688C69.2524 16.5834 70.3411 16.0462 73.1701 15.1985C73.4436 15.1173 73.7255 15.0386 73.9975 14.9723C74.1385 14.9377 74.2364 14.9196 74.3386 14.8584C74.3069 14.8333 74.3437 14.8313 74.282 14.803C73.8664 14.6054 73.7549 14.5347 73.6348 14.0429C73.6207 13.9852 73.5999 13.8457 73.6688 13.816C73.6964 13.8038 74.3489 13.7478 74.3836 13.7594C74.3469 13.7473 75.3294 14.6833 75.7909 15.323C75.8751 15.4073 75.9619 15.4368 75.9729 15.2219C75.9729 15.0064 76.1775 14.4511 76.2913 14.3713C76.4046 14.2918 77.2205 14.2131 77.9939 14.0656C77.9882 14.0489 77.9997 14.0244 77.9939 14.0084C77.9841 13.98 77.7706 13.9068 77.7319 13.8841C77.5866 13.7948 77.4624 13.6635 77.4147 13.4756C77.3886 13.3735 77.3067 13.0605 77.38 12.9886C77.3852 12.9833 77.3955 12.9571 77.4033 12.9539C77.4329 12.943 77.9707 12.9765 78.1175 12.9539C78.8677 13.7594 79.2759 14.5071 79.4011 14.6209C79.4969 14.7078 79.5329 14.5971 79.5361 14.5874C79.6487 14.3596 79.7981 13.8507 79.9351 13.7935C80.204 13.7453 81.1492 13.6687 81.3078 13.6005C81.3533 13.5214 81.3306 13.5547 81.1943 13.4756C81.0572 13.3969 80.9994 13.0665 81.0012 13.0446C81.0077 12.9654 81.0238 12.7447 81.1025 12.6829C81.1718 12.627 82.1497 12.5143 82.375 12.5459C82.4583 12.5883 82.6169 12.9571 82.5673 13.1134C82.5081 13.3027 82.3405 13.4306 82.4548 13.4409C82.6362 13.4596 83.2468 13.3457 83.5666 13.329C83.6759 13.3218 83.5948 13.2756 83.4295 13.0562C83.0794 12.5895 82.6356 10.9246 82.6129 10.4265C82.6129 10.3355 82.7339 10.2443 82.772 10.1538C82.8221 10.0353 82.7167 10.0114 82.5782 10.0294ZM81.8641 10.6985C81.9773 10.7546 82.2391 11.6879 82.2044 11.8201C82.1722 11.9449 81.1833 12.0472 81.0919 11.9456C81.0238 11.8091 81.1145 10.8235 81.2169 10.7778C81.3191 10.7321 81.6478 10.6863 81.8641 10.6985Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M98.3557 12.6368C98.3845 12.7616 98.2425 13.6855 98.157 13.7646C98.0713 13.8446 97.1302 13.5781 97.0901 13.4477C97.0386 13.3458 97.4923 12.5629 97.601 12.4096C97.7934 12.3368 98.236 12.4835 98.3557 12.6368ZM96.8687 11.5604C96.8289 11.5661 96.8177 11.606 96.8177 11.606C96.8177 11.606 97.0154 11.9 96.9705 12.0815C96.9255 12.2634 95.9211 14.1506 95.8354 14.2356C95.7454 14.3321 95.5067 14.5242 95.3754 14.5418C95.3307 14.5587 95.3097 14.6012 95.3523 14.616C95.5574 14.688 96.3026 14.9212 96.5606 15.011C96.6321 15.036 96.6083 14.9493 96.6083 14.9493C96.6083 14.9493 96.5277 14.7628 96.4948 14.6655C96.4608 14.5695 96.646 14.0868 96.8464 14.0768C96.9678 14.1083 97.9928 14.3995 98.0379 14.4847C98.0829 14.5695 98.0829 14.8198 97.9813 15.0746C97.9633 15.1198 97.7877 15.2112 97.7316 15.2331C97.6744 15.2561 97.6856 15.3232 97.6856 15.3232L98.8215 15.663C98.8215 15.663 98.8912 15.6782 98.8615 15.6092C98.8159 15.4916 98.7874 15.309 98.7303 15.1652C98.6275 14.9042 98.9236 13.0794 99.025 12.7847C99.0939 12.5797 99.2669 12.4719 99.3897 12.4231C99.435 12.4048 99.4226 12.3509 99.3936 12.3368C99.1555 12.212 96.9088 11.5538 96.8687 11.5604Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M100.848 13.9119C101.114 13.5097 101.636 13.4583 102.039 13.8507C102.206 14.0116 102.333 14.4273 102.264 14.6763C102.132 15.1575 101.847 15.6968 101.432 15.7771C101.04 15.8563 100.53 15.7033 100.297 15.4812C100.28 15.3627 100.672 14.2979 100.848 13.9119ZM101.199 12.4899C100.723 12.7293 100.393 12.8183 100.115 12.8799C100.048 12.9538 100.308 13.1069 100.246 13.2827C100.257 13.4812 99.6833 15.1106 99.5471 15.3037C99.4969 15.3744 99.2402 15.6587 99.0826 15.6916C99.009 15.7488 99.1462 15.8114 99.1617 15.8169C99.8198 16.055 100.922 16.5249 101.387 16.4688C102.345 16.4458 102.811 15.3861 102.863 15.2329C102.94 14.9985 103.165 14.2214 102.748 13.6518C102.468 13.2871 102.081 12.8755 101.301 12.9539C101.054 12.9663 101.388 12.5272 101.199 12.4899Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M104.769 14.8358C104.951 14.8704 105.235 14.9613 105.382 15.1087C105.472 15.2219 105.144 16.174 105.063 16.2758C104.849 16.2641 104.129 15.8917 104.066 15.8448C104.098 15.6356 104.644 14.825 104.769 14.8358ZM104.066 13.9521C104.063 13.9711 104.007 13.9737 104.052 14.0297C104.098 14.2008 104.168 14.2922 104.111 14.4511C104.055 14.608 102.828 16.3896 102.658 16.4907C102.557 16.5821 102.288 16.6902 102.227 16.7056C102.165 16.723 102.181 16.7693 102.181 16.7863C102.623 16.9786 103.23 17.2239 103.327 17.2629C103.385 17.2849 103.407 17.2173 103.35 17.1264C103.19 16.8202 103.554 16.4907 103.657 16.4353C103.85 16.4353 104.69 16.752 104.883 17.0126C104.883 17.1374 104.843 17.5846 104.554 17.6593C104.425 17.692 104.406 17.7383 104.475 17.7725C104.519 17.8065 105.243 18.1109 105.531 18.2145C105.531 18.2145 105.615 18.2261 105.553 18.1359C105.49 18.0447 105.496 17.8628 105.472 17.6593C105.45 17.4553 105.915 15.585 106.097 15.3131C106.21 15.1428 106.368 15.0745 106.449 15.0521C106.504 15.0354 106.483 15.007 106.483 14.9838C106.403 14.9266 104.256 14.0078 104.066 13.9521Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M106.88 15.323C107.583 15.1987 107.635 16.1529 107.119 16.2308C106.394 16.3395 106.342 15.4194 106.88 15.323ZM106.681 16.2108C106.934 16.3828 107.331 16.3243 107.469 16.0481C107.59 15.8034 107.511 15.4315 107.266 15.313C106.948 15.1575 106.677 15.2529 106.514 15.4927C106.365 15.7111 106.464 16.0642 106.681 16.2108Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M107.005 15.5618C107.033 15.5752 107.159 15.6132 107.175 15.6414C107.189 15.6666 107.175 15.7088 107.175 15.7088C107.166 15.7148 107.158 15.7495 107.141 15.754C107.056 15.7791 106.966 15.7025 106.925 15.6761C106.942 15.6337 106.991 15.599 107.005 15.5618ZM106.937 15.3918C106.847 15.5836 106.741 15.7452 106.653 15.9361C106.686 15.9516 106.719 15.9754 106.755 15.9924C106.783 15.9455 106.832 15.804 106.88 15.7771C106.924 15.7509 107.014 15.8421 107.027 15.857C107.055 16.0545 106.944 16.1156 107.096 16.174C107.114 16.1323 107.146 16.1124 107.152 16.0725C107.158 16.0358 107.151 15.9472 107.163 15.902C107.188 15.8114 107.429 15.7975 107.311 15.5957C107.245 15.4832 107.054 15.4523 106.937 15.3918Z"
            fill="white"
            fillOpacity="0.8"
          />
        </svg>

        <svg
          width="78"
          height="23"
          viewBox="0 0 78 23"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <mask
            id="mask0_1_84"
            className="mask-type-luminance"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="78"
            height="23"
          >
            <path
              d="M77.1039 0H0V22.4887H77.1039V0Z"
              fill="white"
              fillOpacity="0.8"
            />
          </mask>
          <g mask="url(#mask0_1_84)">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M24.7422 7.68592H25.4479L27.7325 11.8988L30.0178 7.68592H30.7228L27.7325 13.2257L24.7422 7.68592ZM23.6365 7.68592C24.2049 7.68592 24.4794 7.93852 24.7422 8.41252L27.7325 13.9315L30.7228 8.41252C30.9863 7.93852 31.2601 7.68592 31.8285 7.68592L27.7325 15.2479L23.6365 7.68592ZM38.5811 11.3718C38.5811 10.1182 37.5595 9.09702 36.3062 9.09702C35.0535 9.09702 34.0319 10.1182 34.0319 11.3718C34.0319 12.6254 35.0535 13.6472 36.3062 13.6472C37.5595 13.6472 38.5811 12.6254 38.5811 11.3718ZM33.4422 11.3718C33.4422 9.78152 34.7162 8.50712 36.3062 8.50712C37.8962 8.50712 39.1708 9.78152 39.1708 11.3718C39.1708 12.9622 37.8962 14.2365 36.3062 14.2365C34.7162 14.2365 33.4422 12.9622 33.4422 11.3718ZM39.5496 11.3718C39.5496 9.58192 38.0962 8.12832 36.3062 8.12832C34.5162 8.12832 33.0634 9.58192 33.0634 11.3718C33.0634 13.1622 34.5162 14.6159 36.3062 14.6159C38.0962 14.6159 39.5496 13.1622 39.5496 11.3718ZM32.4736 11.3718C32.4736 9.25502 34.1905 7.53832 36.3062 7.53832C38.4225 7.53832 40.1394 9.25502 40.1394 11.3718C40.1394 13.4886 38.4225 15.2052 36.3062 15.2052C34.1905 15.2052 32.4736 13.4886 32.4736 11.3718ZM47.1751 7.68592L44.7847 12.0251V15.0582H44.195V11.825L46.1003 8.34912C46.3223 7.94892 46.6271 7.68592 47.1751 7.68592ZM40.8357 7.68592C41.3834 7.68592 41.689 7.94892 41.9098 8.34912L43.8157 11.825V15.0582H43.2259V12.0251L40.8357 7.68592ZM51.1803 9.51852L54.1709 15.0582H53.4649L51.1803 10.8453L48.8959 15.0582H48.1899L51.1803 9.51852ZM51.1803 7.49622L55.2769 15.0582C54.7079 15.0582 54.4339 14.8056 54.1709 14.3317L51.1803 8.81272L48.1899 14.3317C47.9267 14.8056 47.6534 15.0582 47.0851 15.0582L51.1803 7.49622ZM42.6471 7.68592L44.0054 10.1926L45.3636 7.68592H46.0693L44.0054 11.4669L41.9415 7.68592H42.6471ZM57.4609 11.3718C57.4609 12.6254 58.4829 13.6472 59.7359 13.6472C60.2729 13.6472 60.7679 13.4575 61.1569 13.1519V12.1727H59.4299L59.7569 11.5828H61.8199V13.3312C61.2199 13.9309 60.5879 14.2365 59.7359 14.2365C58.1459 14.2365 56.8719 12.9622 56.8719 11.3718C56.8719 9.78152 58.1459 8.50712 59.7359 8.50712C60.2829 8.50712 60.7679 8.65472 61.2099 8.91822L60.9259 9.43382C60.5779 9.22382 60.1669 9.09702 59.7359 9.09702C58.4829 9.09702 57.4609 10.1182 57.4609 11.3718ZM62.7999 10.6135V13.6783C62.0949 14.605 60.9879 15.2052 59.7359 15.2052C57.6189 15.2052 55.9029 13.4886 55.9029 11.3718C55.9029 9.25502 57.6189 7.53832 59.7359 7.53832C60.4409 7.53832 61.1049 7.72752 61.6729 8.06542C61.4939 8.36002 61.2419 8.46502 60.8099 8.30702C60.4729 8.18072 60.1249 8.12832 59.7359 8.12832C57.9459 8.12832 56.4919 9.58192 56.4919 11.3718C56.4919 13.1622 57.9459 14.6159 59.7359 14.6159C60.7039 14.6159 61.5999 14.2048 62.1999 13.4886V11.2034H59.9559L60.2829 10.6135H62.7999ZM66.7899 13.4996H69.8009V14.0894H66.1999V11.5615H68.6539L68.3379 12.1514H66.7899V13.4996ZM66.1999 8.65472H69.8009V9.24402H66.7899V10.5922H69.1809L68.8539 11.1827H66.1999V8.65472ZM65.2309 7.68592H69.8009C69.8009 8.08562 69.4539 8.27532 68.9909 8.27532H65.8209V14.4683H68.9909C69.5699 14.4683 69.8009 14.7531 69.8009 15.0582H65.2309V7.68592ZM72.3129 9.76072C72.3129 8.52842 73.3239 7.53832 74.5879 7.53832C75.2509 7.53832 75.9349 7.73842 76.4719 8.20202C76.3139 8.50712 76.0609 8.55962 75.6299 8.35952C75.3879 8.24362 75.0609 8.12832 74.6079 8.12832C73.6079 8.12832 72.9019 8.85482 72.9019 9.72902C72.9019 10.719 73.7559 11.151 74.6299 11.4981C75.4619 11.825 76.1349 12.1618 76.1349 12.9725C76.1349 13.6783 75.4299 14.2371 74.6079 14.2371C73.7659 14.2371 72.9979 13.8156 72.4599 13.2891L72.7349 12.7724C73.1449 13.2153 73.9239 13.6466 74.5979 13.6466C75.1659 13.6466 75.5459 13.394 75.5459 12.9835C75.5459 12.6046 75.1879 12.404 74.3349 12.0459C73.4609 11.6774 72.3129 11.193 72.3129 9.76072ZM77.1039 12.9835C77.1039 14.2786 75.8609 15.2058 74.5669 15.2058C73.4819 15.2058 72.6599 14.7734 71.9759 14.1633C72.1439 13.8784 72.5129 13.8577 72.8389 14.0791C73.3349 14.4158 73.8819 14.6159 74.6079 14.6159C75.5979 14.6159 76.5139 13.9101 76.5139 12.9725C76.5139 11.9092 75.6609 11.5194 74.7459 11.151C73.9769 10.8453 73.2819 10.4769 73.2819 9.71862C73.2819 9.05492 73.8499 8.48632 74.6079 8.48632C75.0819 8.48632 75.5349 8.65472 76.0189 9.01282L75.7349 9.51852C75.3139 9.17082 74.9449 9.07622 74.6079 9.07622C74.1869 9.07622 73.8719 9.30742 73.8719 9.68692C73.8719 10.0242 74.1869 10.2872 74.9879 10.6245C75.9349 11.0241 77.1039 11.4773 77.1039 12.9835Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M21.6787 3.20559L20.7142 3.20386C19.6471 3.21943 18.7189 3.80529 18.2174 4.66849L10.8411 17.8053L3.4458 4.66216C2.9436 3.80183 2.0178 3.22116 0.953602 3.20559H0L10.8394 22.4887L21.6787 3.20559Z"
              fill="white"
              fillOpacity="0.8"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M20.0405 0H10.8327H1.62433L10.8425 16.381L20.0405 0ZM12.9254 2.80358C12.9595 2.79608 12.9917 2.79435 13.0252 2.80588C13.0319 2.80847 13.0397 2.8094 13.0476 2.81034C13.0521 2.81087 13.0566 2.8114 13.0609 2.81222C13.0869 2.83817 13.0967 2.87162 13.1036 2.90737V2.91602C13.0971 2.92862 13.0924 2.94201 13.0877 2.95541C13.079 2.98001 13.0703 3.00464 13.0506 3.02443C13.0321 3.04403 13.0137 3.06479 12.9998 3.08785C12.9833 3.11543 12.9594 3.13165 12.9347 3.14848C12.9283 3.15277 12.922 3.1571 12.9156 3.16166L12.903 3.16916C12.8574 3.20376 12.809 3.19626 12.7606 3.18242C12.7456 3.17838 12.7312 3.17204 12.7202 3.16166C12.7081 3.15128 12.7012 3.13687 12.6954 3.1236C12.6799 3.08959 12.6781 3.05614 12.6896 3.01981C12.7035 2.97426 12.7243 2.93274 12.76 2.8993C12.8073 2.85259 12.8603 2.81741 12.9254 2.80358ZM9.56913 4.55363C9.54203 4.56748 9.51613 4.55885 9.49363 4.55132C9.44403 4.53346 9.42503 4.4908 9.42213 4.4262C9.42283 4.42339 9.42363 4.42011 9.42443 4.41651C9.42823 4.40044 9.43363 4.37786 9.44403 4.35759C9.44813 4.34905 9.45113 4.33996 9.45423 4.33082C9.46073 4.3117 9.46723 4.29249 9.48323 4.27804C9.49033 4.27167 9.49663 4.26442 9.50303 4.25717C9.51103 4.24794 9.51913 4.23875 9.52873 4.23132C9.56503 4.20076 9.60253 4.17134 9.64113 4.14597C9.67233 4.12522 9.70863 4.11426 9.74843 4.11368C9.75933 4.11368 9.77083 4.11484 9.78243 4.11772C9.79913 4.12291 9.81123 4.13156 9.81643 4.15116C9.81863 4.16094 9.82323 4.1707 9.82783 4.18035C9.83063 4.18607 9.83333 4.19171 9.83543 4.19729C9.85563 4.24803 9.84813 4.29476 9.82223 4.34204C9.81453 4.35556 9.80523 4.36761 9.79593 4.37962C9.78703 4.39111 9.77823 4.40256 9.77093 4.41526C9.76563 4.42422 9.75653 4.43059 9.74743 4.43705C9.74363 4.43968 9.73983 4.44236 9.73623 4.44523C9.68443 4.48733 9.63023 4.52653 9.56913 4.55363ZM12.8659 4.41872C12.8648 4.43341 12.8633 4.45137 12.8822 4.46083C12.8932 4.466 12.8955 4.47694 12.8851 4.48964C12.8805 4.48733 12.8759 4.48502 12.8661 4.47925C12.869 4.48562 12.8716 4.49144 12.8742 4.49703C12.8788 4.50714 12.8831 4.51656 12.888 4.52768C12.8799 4.52482 12.8718 4.52196 12.862 4.52021C12.8602 4.53761 12.8589 4.5552 12.8575 4.57247C12.8567 4.58272 12.856 4.59278 12.8551 4.60266C12.8523 4.65516 12.8499 4.7059 12.8482 4.7572C12.8476 4.76643 12.847 4.77622 12.8499 4.7849C12.8616 4.80932 12.8565 4.83352 12.8514 4.8578C12.8489 4.86957 12.8464 4.88139 12.8459 4.89331C12.8339 4.90554 12.8252 4.91971 12.8163 4.93407C12.8059 4.95083 12.7954 4.96782 12.7796 4.98209C12.722 5.03343 12.6568 5.06857 12.5859 5.09451C12.5548 5.1055 12.5219 5.10204 12.4919 5.08648C12.4562 5.06857 12.4424 5.03343 12.4401 4.9988C12.4386 4.9735 12.4412 4.94843 12.4437 4.92318C12.4453 4.90757 12.4469 4.89187 12.4475 4.87599C12.449 4.86214 12.4497 4.84898 12.4505 4.8355C12.451 4.8271 12.4515 4.81856 12.4521 4.80969C12.4572 4.75812 12.4621 4.70618 12.467 4.6541C12.4738 4.58212 12.4805 4.50991 12.4879 4.43835C12.4909 4.40446 12.4948 4.37075 12.4986 4.33728C12.5013 4.31378 12.504 4.29037 12.5064 4.26706C12.5107 4.22458 12.5145 4.18243 12.5183 4.14049C12.521 4.11075 12.5237 4.08108 12.5265 4.05141C12.5287 4.03183 12.5314 4.01273 12.5341 3.9935C12.5356 3.9827 12.5372 3.97186 12.5386 3.96087C12.5406 3.9456 12.5422 3.93032 12.5438 3.91509C12.5467 3.88664 12.5497 3.85835 12.5553 3.83055C12.5727 3.75329 12.6038 3.68236 12.6666 3.62816C12.6983 3.60048 12.7312 3.57511 12.7721 3.56934C12.7981 3.56589 12.8252 3.563 12.8499 3.56589C12.8839 3.56934 12.9001 3.58722 12.8989 3.62008C12.8989 3.63752 12.9062 3.65065 12.9134 3.66357C12.9146 3.6656 12.9157 3.66763 12.9168 3.66968C12.929 3.69076 12.9259 3.70976 12.9225 3.72986C12.922 3.7334 12.9214 3.73697 12.9208 3.7406C12.9196 3.74875 12.9176 3.75678 12.9156 3.76484C12.9112 3.78246 12.9067 3.80022 12.9099 3.8196C12.9128 3.83863 12.9093 3.86112 12.903 3.87957C12.8966 3.89283 12.8966 3.90264 12.9006 3.9159C12.9022 3.92411 12.8986 3.93304 12.8951 3.94176C12.8932 3.94652 12.8913 3.95121 12.8903 3.95568C12.8874 3.96549 12.8851 3.97472 12.8839 3.98509C12.8839 4.00873 12.8851 4.03295 12.8862 4.05602C12.8864 4.06253 12.8873 4.06893 12.8881 4.07531C12.89 4.09041 12.892 4.10537 12.8851 4.12118C12.8822 4.12997 12.8837 4.14015 12.8851 4.15025C12.886 4.15606 12.8868 4.16184 12.8868 4.16733C12.887 4.17518 12.8867 4.18298 12.8864 4.19074C12.8858 4.20403 12.8852 4.21728 12.8874 4.23072C12.8891 4.2394 12.8891 4.24572 12.8868 4.25325C12.8839 4.25958 12.8822 4.26936 12.8862 4.27458C12.8942 4.2882 12.8927 4.30219 12.8912 4.31632C12.8899 4.32791 12.8887 4.33959 12.8926 4.35127L12.8839 4.36277C12.8707 4.37953 12.8678 4.39795 12.8661 4.41697L12.8659 4.41872ZM9.62273 5.07318C9.64523 5.09798 9.65503 5.12914 9.65273 5.16141C9.65123 5.17457 9.65783 5.18284 9.66473 5.19161C9.66853 5.19632 9.67233 5.20117 9.67523 5.20698C9.64863 5.21793 9.64403 5.2237 9.65043 5.24965C9.65303 5.2634 9.65913 5.27712 9.66563 5.2918C9.66783 5.29688 9.67003 5.302 9.67233 5.30731C9.67203 5.30782 9.67173 5.30837 9.67153 5.30893C9.66643 5.3195 9.66063 5.33178 9.66883 5.34826C9.67113 5.35634 9.66713 5.36899 9.66313 5.37767C9.65383 5.3961 9.64983 5.41226 9.65153 5.43243C9.65243 5.44573 9.65043 5.45967 9.64833 5.47375C9.64763 5.47865 9.64693 5.4835 9.64633 5.48839C9.64523 5.49573 9.64443 5.5034 9.64363 5.51111C9.64153 5.53119 9.63923 5.55192 9.63143 5.57025C9.62113 5.59675 9.62173 5.6215 9.62243 5.64837C9.62253 5.65188 9.62263 5.65543 9.62273 5.65903C9.62383 5.69366 9.62213 5.72824 9.61813 5.76287C9.61603 5.77695 9.61153 5.79085 9.60693 5.80479C9.60393 5.81421 9.60083 5.82368 9.59853 5.83319C9.59623 5.84875 9.59623 5.86491 9.59623 5.88047C9.59523 5.88656 9.59513 5.89316 9.59493 5.8999C9.59473 5.90909 9.59453 5.91851 9.59223 5.92719C9.58443 5.95498 9.58103 5.98352 9.57763 6.01164C9.57673 6.01911 9.57583 6.0265 9.57483 6.03389C9.56993 6.07446 9.56343 6.11456 9.55683 6.15506L9.55583 6.16136C9.55583 6.16356 9.55563 6.16566 9.55533 6.16776C9.55493 6.17106 9.55453 6.17426 9.55533 6.17746C9.55743 6.19806 9.55623 6.21866 9.55493 6.23936C9.55323 6.26836 9.55153 6.29736 9.55933 6.32566C9.56013 6.32946 9.55883 6.33386 9.55753 6.33816C9.55683 6.34036 9.55623 6.34256 9.55583 6.34466C9.55403 6.35516 9.55223 6.36566 9.55043 6.37606C9.54483 6.40786 9.53943 6.43906 9.53333 6.47036C9.53143 6.47986 9.52883 6.48876 9.52613 6.49806C9.52473 6.50296 9.52323 6.50786 9.52183 6.51306C9.52153 6.51506 9.52123 6.51706 9.52103 6.51906C9.52013 6.52546 9.51913 6.53246 9.51783 6.54076H9.54143C9.54663 6.57066 9.54143 6.57876 9.51143 6.57706C9.51083 6.57866 9.51023 6.58036 9.50973 6.58206C9.50603 6.59286 9.50243 6.60336 9.48553 6.59836L9.47283 6.60526C9.43133 6.64796 9.38293 6.67976 9.33103 6.70856C9.30563 6.72236 9.28083 6.73096 9.25143 6.72756C9.17533 6.71896 9.15693 6.69526 9.15003 6.62436C9.14473 6.57446 9.14683 6.52426 9.14883 6.47406C9.14953 6.45806 9.15013 6.44196 9.15053 6.42596C9.15163 6.39756 9.15343 6.36906 9.15523 6.34046C9.15803 6.29376 9.16093 6.24686 9.16093 6.19996C9.16093 6.17796 9.16313 6.15666 9.16523 6.13556C9.16643 6.12396 9.16763 6.11236 9.16843 6.10076C9.17093 6.08196 9.17123 6.06326 9.17153 6.04432C9.17163 6.03301 9.17183 6.02165 9.17253 6.0102C9.17253 6.00452 9.17393 5.99912 9.17553 5.99358C9.17633 5.99072 9.17703 5.98781 9.17763 5.98486C9.17823 5.98024 9.17933 5.97585 9.18033 5.97161C9.18143 5.96685 9.18253 5.96233 9.18283 5.95775C9.18693 5.8897 9.19093 5.81934 9.19443 5.75017C9.19563 5.72727 9.19603 5.7041 9.19633 5.68106C9.19643 5.6733 9.19653 5.66559 9.19673 5.65788C9.19673 5.64731 9.19733 5.63692 9.19803 5.62676C9.19843 5.62034 9.19873 5.61397 9.19903 5.60774C9.20303 5.56739 9.20643 5.52759 9.20943 5.48724C9.21853 5.37998 9.24223 5.27619 9.30913 5.18796C9.36213 5.1176 9.43303 5.07032 9.51953 5.04784C9.55703 5.038 9.59623 5.0386 9.62273 5.07318ZM10.4332 5.24965C10.4321 5.2652 10.4292 5.28076 10.4223 5.29577C10.4179 5.3074 10.4179 5.32038 10.418 5.3352C10.418 5.34166 10.418 5.34854 10.4177 5.35574C10.4011 5.3611 10.3994 5.37763 10.3978 5.3924C10.3975 5.39503 10.3973 5.39767 10.3969 5.40016C10.3958 5.41946 10.3958 5.43894 10.3958 5.45838C10.3958 5.47786 10.3958 5.4973 10.3946 5.51665C10.3946 5.52824 10.393 5.54005 10.3913 5.55234C10.3902 5.56074 10.389 5.56942 10.3883 5.57833C10.3869 5.61231 10.385 5.64648 10.3831 5.68069C10.3812 5.7155 10.3793 5.75041 10.3779 5.78536C10.3771 5.80632 10.3783 5.82732 10.3794 5.84829C10.3799 5.85729 10.3805 5.86629 10.3808 5.87529L10.3802 5.88799C10.3692 5.90965 10.3692 5.93347 10.3692 5.95725C10.3692 5.96828 10.3692 5.97927 10.3681 5.99003C10.3618 6.06496 10.337 6.13076 10.2828 6.18376C10.2205 6.24496 10.1444 6.28186 10.0677 6.29686C10.0279 6.30426 9.98703 6.28126 9.96463 6.24036C9.94963 6.21376 9.93923 6.18496 9.93923 6.15326C9.93923 6.14116 9.93973 6.12896 9.94023 6.11686C9.94123 6.09236 9.94233 6.06796 9.93923 6.04368C9.93473 6.02078 9.93863 5.99931 9.94253 5.9777C9.94523 5.96283 9.94783 5.94787 9.94783 5.93236C9.94783 5.9144 9.94933 5.89639 9.95083 5.87839C9.95123 5.87391 9.95153 5.86943 9.95193 5.86491C9.95303 5.85798 9.95303 5.85106 9.95133 5.84644C9.93693 5.80839 9.94553 5.77206 9.95483 5.73632L9.95653 5.72423C9.94773 5.70239 9.95033 5.6806 9.95283 5.65894C9.95453 5.64505 9.95613 5.63124 9.95483 5.61753C9.95303 5.58812 9.96053 5.56162 9.96923 5.53391C9.97383 5.51992 9.97413 5.50473 9.97443 5.49005C9.97453 5.48479 9.97463 5.47957 9.97493 5.47454C9.97683 5.44688 9.97913 5.41923 9.98153 5.39143C9.98283 5.37634 9.98413 5.36119 9.98533 5.34596C9.98623 5.32698 9.98723 5.30819 9.98833 5.28949C9.98933 5.27171 9.99023 5.25408 9.99113 5.23639C9.99283 5.20934 9.99403 5.18238 9.99533 5.1555C9.99733 5.11017 9.99943 5.06506 10.0038 5.02013C10.0095 4.96191 10.0222 4.90309 10.0504 4.85175C10.0781 4.7993 10.122 4.76357 10.1727 4.73587C10.2257 4.70821 10.2839 4.69376 10.3439 4.68743C10.386 4.68457 10.4257 4.67187 10.4632 4.65054C10.4742 4.64486 10.4864 4.64076 10.4989 4.63651C10.508 4.63337 10.5174 4.63018 10.5266 4.6263C10.5439 4.61938 10.563 4.61074 10.5808 4.60036C10.6096 4.58249 10.6408 4.57039 10.6748 4.56748C10.7169 4.56231 10.7532 4.5727 10.7745 4.61536C10.7783 4.62321 10.7831 4.63092 10.7878 4.63868C10.7974 4.65428 10.807 4.67007 10.8097 4.68743C10.8189 4.73125 10.8206 4.77622 10.7947 4.81892C10.7682 4.86043 10.7325 4.88924 10.6927 4.91865C10.6454 4.95383 10.597 4.99017 10.5555 5.03228C10.5157 5.07263 10.48 5.1176 10.4575 5.16894C10.4471 5.19544 10.4378 5.22314 10.4332 5.24965ZM9.92073 1.31933L9.92713 1.31529H10.0038C10.0303 1.32278 10.058 1.33086 10.0845 1.33951C10.183 1.37295 10.2482 1.43754 10.277 1.53787C10.292 1.59265 10.2972 1.64685 10.288 1.70279C10.2811 1.74084 10.2643 1.77486 10.2447 1.806C10.2374 1.81732 10.2295 1.82808 10.2216 1.83877C10.2135 1.84986 10.2054 1.86086 10.198 1.87231C10.1955 1.87511 10.1954 1.87909 10.1953 1.88314C10.1951 1.88662 10.195 1.89015 10.1934 1.89307C10.1915 1.89745 10.1897 1.90234 10.1878 1.90728C10.1827 1.92121 10.1774 1.93552 10.1681 1.93978C10.1595 1.94408 10.1522 1.94916 10.1449 1.95433C10.1413 1.95679 10.1378 1.95927 10.134 1.96169L10.1254 1.96688C10.1241 1.96972 10.123 1.97297 10.122 1.97622C10.1202 1.98157 10.1185 1.98694 10.1156 1.99052C10.1138 1.99316 10.11 1.99387 10.1059 1.9946C10.1021 1.99531 10.098 1.99605 10.0954 1.9986C10.0793 2.01129 10.0626 2.0257 10.0493 2.04185C10.0401 2.05266 10.0309 2.06339 10.0215 2.07412C9.98833 2.11258 9.95503 2.15099 9.92713 2.19292C9.92233 2.20001 9.91753 2.20707 9.91263 2.21413C9.88953 2.24782 9.86633 2.28154 9.84873 2.31921C9.84373 2.3305 9.83673 2.3406 9.82953 2.35084C9.82173 2.36205 9.81383 2.37342 9.80833 2.38667C9.78613 2.4367 9.76363 2.48639 9.74113 2.53603C9.72213 2.57792 9.70313 2.61976 9.68443 2.66172C9.66753 2.69987 9.65123 2.73822 9.63503 2.77653C9.62343 2.80366 9.61193 2.83077 9.60023 2.85778C9.59223 2.87623 9.58583 2.89526 9.58873 2.91544C9.58923 2.92698 9.58583 2.93793 9.58063 2.94889C9.57473 2.96403 9.56753 2.9789 9.56053 2.99369C9.55743 3.00029 9.55423 3.00688 9.55123 3.01347C9.54863 3.0178 9.54633 3.02255 9.54403 3.02731C9.54173 3.03207 9.53943 3.03682 9.53683 3.04115C9.50513 3.09016 9.48903 3.14552 9.47513 3.20087C9.47173 3.21278 9.46623 3.2242 9.46083 3.23561C9.45783 3.24189 9.45473 3.24816 9.45213 3.2545C9.44973 3.26043 9.44723 3.2664 9.44483 3.27239C9.43773 3.28969 9.43053 3.30714 9.42503 3.32427C9.41743 3.34283 9.41173 3.36182 9.40603 3.38085C9.40253 3.39257 9.39893 3.40431 9.39503 3.41596C9.38953 3.43271 9.38353 3.44931 9.37763 3.46583C9.37233 3.48057 9.36703 3.49526 9.36213 3.50995C9.35983 3.51917 9.35763 3.5284 9.35533 3.53762C9.35083 3.55608 9.34633 3.57453 9.34143 3.59298C9.34033 3.59871 9.33883 3.60399 9.33723 3.60938C9.33633 3.61268 9.33533 3.61601 9.33443 3.61951C9.33363 3.6234 9.33313 3.6273 9.33273 3.63134C9.33233 3.6351 9.33183 3.63899 9.33103 3.64315C9.33083 3.6449 9.33093 3.64665 9.33113 3.64835C9.33133 3.65171 9.33163 3.65489 9.32933 3.65757C9.32123 3.68005 9.31193 3.70254 9.30223 3.7233C9.29473 3.73714 9.29293 3.74925 9.30043 3.76194C9.30453 3.7677 9.30563 3.77693 9.30333 3.78212C9.29553 3.79772 9.28633 3.81286 9.27743 3.82753C9.27643 3.82912 9.27543 3.83071 9.27453 3.83229C9.27333 3.83572 9.27133 3.83933 9.26943 3.84283C9.26793 3.84579 9.26633 3.84867 9.26533 3.85132C9.26413 3.85599 9.26303 3.86069 9.26193 3.86538C9.25493 3.89426 9.24793 3.92338 9.24053 3.95165C9.23953 3.96101 9.23553 3.96869 9.23123 3.9772C9.23053 3.97865 9.22973 3.98013 9.22893 3.98163C9.22613 3.98814 9.22273 3.99457 9.21913 4.00106C9.21333 4.01184 9.20743 4.02282 9.20413 4.03469C9.20053 4.0462 9.19923 4.05839 9.19793 4.07056C9.19703 4.07788 9.19623 4.0852 9.19503 4.09235C9.19233 4.10878 9.18933 4.12506 9.18633 4.14135C9.18333 4.15764 9.18023 4.17393 9.17763 4.19037C9.17693 4.19937 9.17703 4.20856 9.17713 4.21775C9.17723 4.23044 9.17733 4.24319 9.17533 4.25551C9.17493 4.25759 9.17453 4.25967 9.17403 4.26179C9.16763 4.29208 9.16123 4.32255 9.13213 4.34143C9.12343 4.34605 9.11883 4.35644 9.11713 4.36452C9.10773 4.39153 9.10103 4.41905 9.09443 4.4461L9.09353 4.44984L9.09063 4.46138C9.07203 4.48115 9.06443 4.5064 9.05693 4.53184C9.05253 4.54652 9.04813 4.56125 9.04163 4.57501C9.01603 4.62289 9.00393 4.67497 8.99183 4.72751C8.98883 4.74007 8.98593 4.75267 8.98283 4.76528C8.97113 4.81182 8.96083 4.85877 8.95053 4.90591C8.94353 4.93758 8.93663 4.96935 8.92923 5.00111C8.92373 5.02512 8.91803 5.04913 8.91233 5.07318C8.90313 5.11206 8.89393 5.15107 8.88533 5.19027C8.88383 5.19678 8.88433 5.20352 8.88483 5.2104C8.88513 5.21386 8.88533 5.21733 8.88533 5.22084C8.88493 5.22314 8.88483 5.22554 8.88473 5.22795C8.88463 5.23159 8.88443 5.23524 8.88303 5.2387C8.87673 5.24734 8.87383 5.25426 8.88023 5.26465L8.87843 5.27961C8.87173 5.28543 8.87263 5.2912 8.87373 5.29863C8.87403 5.30011 8.87423 5.30163 8.87443 5.30329C8.87673 5.31364 8.87043 5.33095 8.86173 5.33497C8.85123 5.34111 8.84973 5.34937 8.84813 5.35875L8.84793 5.35981C8.84713 5.36355 8.84583 5.36724 8.84463 5.37093C8.84253 5.37735 8.84043 5.38372 8.84043 5.39033C8.83693 5.40131 8.83463 5.41512 8.83923 5.4238C8.85143 5.45205 8.84673 5.48031 8.84043 5.50741C8.83843 5.51517 8.83403 5.52233 8.82953 5.52957C8.82643 5.53475 8.82323 5.53996 8.82083 5.54546C8.82003 5.54721 8.81913 5.54897 8.81823 5.55081C8.81333 5.56051 8.80803 5.57122 8.81043 5.57948C8.81623 5.60566 8.80803 5.62842 8.79993 5.65068C8.79753 5.65733 8.79513 5.66393 8.79313 5.67058C8.78793 5.68272 8.78453 5.69537 8.78453 5.70922C8.78563 5.73919 8.78393 5.7692 8.78163 5.79861C8.78103 5.80609 8.77523 5.81361 8.77003 5.81934C8.75973 5.82917 8.75623 5.83956 8.76033 5.85336C8.76313 5.86722 8.76143 5.88047 8.75563 5.89492C8.74943 5.91108 8.74743 5.92913 8.74533 5.94737C8.74513 5.94926 8.74493 5.9512 8.74473 5.95314C8.74203 5.96777 8.73863 5.9825 8.73523 5.99728C8.72763 6.0302 8.71993 6.06346 8.71993 6.09726C8.71993 6.10826 8.71993 6.11806 8.73433 6.12036C8.73893 6.12096 8.74473 6.12726 8.74473 6.13016C8.74483 6.13686 8.74523 6.14356 8.74563 6.15036C8.74713 6.17766 8.74873 6.20486 8.73203 6.22996C8.73063 6.23306 8.73053 6.23666 8.73033 6.24046C8.73033 6.24296 8.73023 6.24566 8.72973 6.24836C8.72683 6.26276 8.72343 6.27486 8.71243 6.28696C8.69633 6.30546 8.68593 6.32736 8.68473 6.35386C8.68473 6.37726 8.68153 6.40016 8.67833 6.42316C8.67643 6.43656 8.67453 6.44996 8.67323 6.46346C8.67033 6.47906 8.66923 6.49456 8.66923 6.51076L8.67663 6.52516C8.70143 6.55456 8.69973 6.56666 8.66113 6.58046C8.66293 6.60516 8.65513 6.62786 8.64713 6.65086C8.64523 6.65636 8.64333 6.66196 8.64153 6.66756C8.63203 6.69756 8.62833 6.73096 8.62473 6.76376C8.62433 6.76686 8.62403 6.76996 8.62363 6.77316C8.61563 6.83476 8.60753 6.89766 8.60003 6.95996C8.59593 6.99386 8.59173 7.02786 8.58763 7.06186C8.57573 7.16006 8.56393 7.25836 8.55103 7.35606C8.54063 7.43626 8.52963 7.51636 8.51873 7.59596C8.51763 7.60426 8.51653 7.61246 8.51543 7.62066C8.50733 7.68036 8.49943 7.73946 8.48873 7.79776C8.48653 7.81116 8.48443 7.82466 8.48233 7.83816C8.47353 7.89406 8.46483 7.95006 8.44663 8.00306C8.42413 8.06826 8.38383 8.11206 8.31633 8.12936C8.26393 8.14206 8.21143 8.14546 8.16533 8.10686C8.13593 8.08146 8.11403 8.05206 8.10653 8.01346C8.10043 7.98706 8.09423 7.96046 8.08793 7.93386C8.07643 7.88516 8.06493 7.83606 8.05403 7.78686C8.04813 7.75456 8.04313 7.72246 8.03813 7.69006C8.03333 7.65956 8.02853 7.62886 8.02293 7.59776C8.01813 7.56966 8.01363 7.54166 8.00903 7.51386C8.00383 7.48146 7.99853 7.44916 7.99293 7.41716C7.99203 7.41306 7.99023 7.40946 7.98853 7.40616C7.98693 7.40306 7.98543 7.40006 7.98483 7.39706C7.98423 7.39466 7.98303 7.39216 7.98183 7.38966C7.97993 7.38556 7.97803 7.38166 7.97913 7.37916C7.98763 7.36386 7.98333 7.34856 7.97933 7.33436C7.97173 7.30536 7.96763 7.27486 7.96373 7.24516C7.96123 7.22536 7.95863 7.20556 7.95493 7.18596C7.95263 7.16866 7.94393 7.16066 7.92323 7.16466C7.95663 7.12716 7.94623 7.11216 7.91743 7.08796V7.08216C7.93083 7.04036 7.92373 6.99916 7.91653 6.95696L7.91573 6.95246C7.90883 6.91286 7.90243 6.87366 7.89613 6.83436C7.89013 6.79766 7.88403 6.76086 7.87763 6.72356C7.86993 6.67166 7.86233 6.62016 7.85453 6.56886C7.85073 6.54316 7.84693 6.51746 7.84313 6.49176C7.83463 6.43596 7.82723 6.38076 7.81973 6.32556C7.81603 6.29786 7.81233 6.27026 7.80853 6.24266C7.79403 6.14806 7.77913 6.05346 7.76413 5.96006C7.76123 5.93472 7.75713 5.90992 7.75313 5.88513C7.75273 5.8813 7.75243 5.87733 7.75213 5.87336C7.75073 5.85484 7.74923 5.83554 7.73643 5.81934C7.73123 5.81361 7.73123 5.80147 7.73183 5.79168C7.73583 5.74971 7.72973 5.7095 7.72343 5.66873C7.72253 5.66301 7.72173 5.65728 7.72083 5.65155C7.71153 5.59689 7.70293 5.54075 7.69453 5.48548C7.69253 5.47255 7.69053 5.45967 7.68853 5.44684C7.68713 5.43553 7.68503 5.42463 7.68293 5.41373C7.67973 5.39757 7.67663 5.38141 7.67593 5.36382C7.67533 5.35288 7.66493 5.34018 7.65623 5.3298C7.64703 5.31825 7.64363 5.30847 7.64363 5.29406C7.64323 5.28783 7.64253 5.28159 7.64183 5.27532C7.64013 5.25962 7.63833 5.24383 7.64243 5.22771C7.64473 5.21751 7.64403 5.20731 7.64323 5.19641C7.64283 5.19073 7.64243 5.18487 7.64243 5.17873C7.63673 5.18104 7.62863 5.1839 7.61883 5.18736C7.61843 5.18598 7.61793 5.18455 7.61753 5.18311C7.61583 5.17808 7.61423 5.17323 7.61653 5.17009C7.62513 5.15509 7.61703 5.14355 7.60673 5.13491C7.59633 5.12683 7.58423 5.12162 7.57153 5.1176C7.56693 5.11704 7.55943 5.12508 7.55713 5.13145C7.55393 5.13958 7.55093 5.14784 7.54783 5.15624C7.54413 5.16626 7.54043 5.17642 7.53633 5.18681C7.53553 5.18861 7.53473 5.19055 7.53393 5.19253C7.53073 5.2007 7.52733 5.20929 7.51393 5.20929C7.51313 5.20929 7.51173 5.21451 7.51013 5.2207C7.50913 5.22434 7.50803 5.22836 7.50693 5.23178C7.50363 5.23275 7.49753 5.23607 7.49123 5.23944C7.48993 5.24018 7.48863 5.24087 7.48743 5.24157C7.48743 5.24383 7.48753 5.24604 7.48773 5.24831C7.48893 5.27255 7.49013 5.29623 7.47003 5.31364C7.46963 5.32536 7.46343 5.33501 7.45723 5.34466C7.44883 5.35782 7.44043 5.37093 7.44643 5.38917L7.44413 5.39494C7.43003 5.40681 7.42723 5.42324 7.42453 5.43987C7.42303 5.44831 7.42173 5.45676 7.41873 5.46475C7.41753 5.46826 7.41753 5.47223 7.41763 5.47611C7.41773 5.48507 7.41783 5.49352 7.40263 5.49472C7.40203 5.50681 7.40143 5.51835 7.39913 5.5299C7.39903 5.5311 7.39893 5.53225 7.39883 5.53341C7.39853 5.53839 7.39813 5.5431 7.39633 5.54777C7.39193 5.55834 7.38713 5.56905 7.38223 5.57981C7.37673 5.59195 7.37113 5.60418 7.36633 5.61637C7.36533 5.61891 7.36653 5.62214 7.36783 5.62588C7.36883 5.62893 7.37003 5.63235 7.37033 5.636C7.35183 5.64463 7.34443 5.66425 7.34043 5.68443C7.33803 5.69712 7.33513 5.70922 7.32773 5.72016C7.30523 5.75595 7.29133 5.79514 7.27873 5.83494C7.27773 5.83725 7.27653 5.83956 7.27533 5.84182C7.27363 5.84524 7.27183 5.84856 7.27113 5.85166C7.26653 5.86301 7.26283 5.87349 7.25793 5.88716L7.25623 5.89201C7.25523 5.89284 7.25373 5.89381 7.25203 5.89496C7.24773 5.89778 7.24183 5.90166 7.23773 5.90701C7.20783 5.93989 7.17143 5.96122 7.12533 5.96468C7.11793 5.96468 7.11023 5.96537 7.10263 5.96607C7.08703 5.9675 7.07123 5.96893 7.05613 5.96468C6.98123 5.94912 6.94083 5.89778 6.92643 5.82686C6.92473 5.81823 6.92583 5.80955 6.92753 5.80262C6.93823 5.76652 6.95013 5.73101 6.96183 5.69592C6.96603 5.68337 6.97023 5.6709 6.97433 5.65848C6.97973 5.64191 6.98583 5.62542 6.99193 5.60899C7.00443 5.57514 7.01683 5.54135 7.02393 5.50681C7.03013 5.47542 7.04163 5.44767 7.05343 5.4195C7.05563 5.41406 7.05793 5.40856 7.06013 5.40302C7.07753 5.36091 7.09303 5.3177 7.09933 5.27213C7.10233 5.25828 7.10923 5.24618 7.11903 5.23409C7.13513 5.21622 7.13913 5.19142 7.14203 5.16663L7.14223 5.16506C7.14453 5.14936 7.14693 5.13219 7.15593 5.11931C7.17873 5.0851 7.18823 5.04571 7.19743 5.00748C7.19803 5.00518 7.19853 5.00287 7.19913 5.00056C7.20363 4.98237 7.21003 4.96565 7.21643 4.94866C7.21813 4.94405 7.21983 4.93948 7.22163 4.93481C7.22843 4.91136 7.23663 4.88841 7.24483 4.86546C7.25823 4.82807 7.27153 4.79076 7.27873 4.75142C7.28193 4.73213 7.28873 4.71357 7.29583 4.69459C7.29763 4.68974 7.29943 4.68485 7.30123 4.67995C7.30363 4.671 7.30693 4.66232 7.31023 4.65364C7.31403 4.64385 7.31773 4.63411 7.32023 4.624C7.32363 4.60382 7.32883 4.58535 7.33923 4.56808C7.34613 4.55594 7.35013 4.54098 7.35363 4.52768C7.36643 4.48969 7.37893 4.45169 7.39133 4.41378C7.40513 4.37168 7.41893 4.32966 7.43323 4.28783C7.43443 4.28391 7.43563 4.27998 7.43683 4.27606C7.44663 4.24517 7.45663 4.21364 7.46833 4.18344C7.48683 4.13271 7.51673 4.09408 7.56283 4.06525C7.64593 4.01277 7.77333 4.02834 7.83443 4.11368C7.85983 4.14886 7.87713 4.19037 7.88463 4.23418C7.89023 4.26673 7.89603 4.29924 7.90173 4.33179C7.91523 4.40834 7.92873 4.48502 7.94163 4.56231C7.94483 4.58226 7.94733 4.60239 7.94983 4.62256C7.95433 4.65765 7.95873 4.69279 7.96643 4.72723C7.96883 4.7367 7.96953 4.74644 7.97033 4.75618C7.97173 4.77483 7.97313 4.79339 7.98603 4.80969C7.98803 4.8126 7.98773 4.81777 7.98743 4.82331C7.98723 4.82747 7.98703 4.8319 7.98773 4.83564C7.98873 4.83929 7.98963 4.84298 7.99073 4.84667C7.99343 4.85688 7.99633 4.86727 7.99753 4.8783C7.99833 4.88301 7.99873 4.88813 7.99923 4.89381C7.99983 4.90139 8.00053 4.90993 8.00223 4.91981C8.00973 4.92498 8.02103 4.93287 8.01253 4.95153C8.01103 4.95573 8.01333 4.96145 8.01553 4.96704C8.01663 4.96986 8.01773 4.97263 8.01833 4.97516C8.01853 4.97752 8.01933 4.97992 8.02013 4.98223C8.02123 4.9856 8.02223 4.98869 8.02123 4.99072C8.00703 5.0133 8.01283 5.035 8.01863 5.05665C8.02133 5.06658 8.02393 5.07651 8.02463 5.08648C8.02673 5.09715 8.02783 5.10795 8.02903 5.11875C8.03013 5.12956 8.03133 5.14036 8.03333 5.15103C8.03613 5.16321 8.03803 5.17559 8.03993 5.18787C8.04263 5.20532 8.04523 5.22268 8.05063 5.23926C8.05643 5.26183 8.05843 5.28473 8.06043 5.30745C8.06093 5.31378 8.06153 5.32005 8.06213 5.32633C8.06393 5.33395 8.06913 5.34088 8.07573 5.34951C8.07763 5.352 8.07963 5.35464 8.08173 5.3575C8.07323 5.37823 8.08363 5.399 8.09413 5.41974C8.09703 5.42551 8.09993 5.43128 8.10253 5.43705C8.10433 5.44384 8.10673 5.45039 8.10903 5.45686C8.11333 5.46849 8.11753 5.48003 8.11863 5.49301C8.12093 5.53571 8.12153 5.53678 8.13963 5.56937L8.14113 5.572C8.12173 5.59624 8.13103 5.62251 8.13943 5.64611C8.14003 5.64772 8.14053 5.64939 8.14113 5.651C8.15093 5.67866 8.15723 5.7046 8.15613 5.73346C8.15473 5.75862 8.16363 5.78208 8.17243 5.80567C8.17523 5.81292 8.17793 5.82012 8.18033 5.82742L8.18433 5.8355C8.19473 5.86375 8.20163 5.88799 8.18723 5.91911C8.17993 5.93776 8.17823 5.95845 8.17653 5.97987C8.17573 5.99026 8.17493 6.00083 8.17343 6.01136C8.18373 6.01367 8.19073 6.01542 8.19763 6.01658C8.17973 6.03906 8.19413 6.05806 8.20683 6.07476C8.21613 6.08746 8.21843 6.09956 8.22013 6.11456C8.22203 6.13656 8.21903 6.15686 8.21603 6.17756C8.21543 6.18136 8.21493 6.18516 8.21433 6.18896C8.21313 6.19646 8.21263 6.20626 8.21493 6.21376C8.22643 6.24236 8.22653 6.27216 8.22663 6.30246C8.22673 6.31496 8.22673 6.32746 8.22763 6.34006C8.24373 6.34586 8.24953 6.35446 8.24543 6.37526C8.24273 6.38916 8.24443 6.40406 8.24603 6.41896C8.24643 6.42266 8.24683 6.42636 8.24723 6.43006C8.24763 6.43636 8.25233 6.44186 8.25643 6.44686C8.25723 6.44776 8.25803 6.44876 8.25873 6.44956C8.26183 6.45336 8.26513 6.45616 8.26923 6.45956C8.27203 6.46196 8.27523 6.46456 8.27893 6.46806C8.27973 6.46616 8.28053 6.46416 8.28133 6.46226C8.28743 6.44756 8.29353 6.43326 8.29503 6.41786C8.30243 6.36916 8.30843 6.32006 8.31433 6.27096C8.31573 6.25906 8.31723 6.24706 8.31863 6.23506C8.33373 6.13886 8.34863 6.04368 8.36483 5.94852C8.36873 5.92243 8.37213 5.89621 8.37563 5.86994C8.37973 5.83817 8.38393 5.80627 8.38903 5.77437C8.39493 5.74016 8.40123 5.70613 8.40763 5.67219C8.41973 5.60714 8.43183 5.54236 8.44093 5.47685C8.45403 5.38996 8.47233 5.30408 8.49043 5.21927L8.49343 5.20523C8.50873 5.13547 8.52193 5.06593 8.53503 4.99645C8.54313 4.95397 8.55113 4.91154 8.55963 4.86907C8.56293 4.85037 8.56793 4.8319 8.57293 4.81352C8.57593 4.80244 8.57903 4.79136 8.58153 4.78028C8.58683 4.75992 8.59123 4.73951 8.59573 4.71887C8.59853 4.70567 8.60143 4.69233 8.60463 4.6788C8.60613 4.67035 8.60853 4.66176 8.61103 4.65308C8.61303 4.64574 8.61513 4.63831 8.61673 4.63092C8.63023 4.57958 8.64363 4.52842 8.65713 4.47727C8.67053 4.42606 8.68393 4.37491 8.69743 4.32357C8.70313 4.30233 8.70983 4.28128 8.71643 4.26013C8.72513 4.23261 8.73383 4.20496 8.74063 4.17652C8.74693 4.15345 8.75073 4.13007 8.75443 4.10677C8.75803 4.08467 8.76163 4.06264 8.76723 4.04103C8.78163 3.98999 8.79643 3.93925 8.81133 3.8885C8.82613 3.83776 8.84103 3.78702 8.85543 3.73599C8.85653 3.73063 8.85773 3.72554 8.85893 3.7205C8.86083 3.71252 8.86263 3.70469 8.86403 3.6962C8.86523 3.69297 8.86573 3.68927 8.86623 3.68571C8.86693 3.68037 8.86763 3.67533 8.87043 3.67256C8.88473 3.65824 8.88483 3.64178 8.88503 3.62541C8.88513 3.61935 8.88523 3.61332 8.88593 3.6074C8.88903 3.59418 8.89343 3.58051 8.89753 3.56757C8.89813 3.56584 8.89863 3.56413 8.89923 3.56242C8.90073 3.55835 8.90253 3.55416 8.90433 3.54991C8.90653 3.54454 8.90883 3.53906 8.91073 3.53359C8.91793 3.50829 8.92483 3.48299 8.93173 3.45765C8.94263 3.41774 8.95353 3.37775 8.96553 3.33754C8.97093 3.32063 8.97783 3.30452 8.98463 3.28837C8.99093 3.27367 8.99723 3.25893 9.00243 3.24354C9.00803 3.22871 9.01193 3.21313 9.01583 3.19744C9.01883 3.18568 9.02173 3.17386 9.02553 3.16224C9.02933 3.15197 9.03353 3.14169 9.03773 3.13152C9.04103 3.12342 9.04433 3.11538 9.04733 3.10746C9.04993 3.10147 9.05263 3.09574 9.05523 3.09014C9.06023 3.07956 9.06493 3.06937 9.06873 3.05845C9.09053 2.99757 9.11253 2.93642 9.13463 2.87507C9.15823 2.80974 9.18183 2.74416 9.20533 2.67845C9.20913 2.66727 9.21283 2.65598 9.21663 2.64464C9.23083 2.60214 9.24533 2.55874 9.26123 2.51641C9.29413 2.42473 9.32813 2.3342 9.36213 2.24482C9.38343 2.18891 9.40483 2.13299 9.42623 2.07704C9.45583 1.99969 9.48553 1.92226 9.51493 1.84463C9.53333 1.79333 9.55183 1.74198 9.57313 1.69183C9.58323 1.66887 9.59493 1.64689 9.60663 1.62493C9.61703 1.60553 9.62733 1.58614 9.63653 1.56612C9.65963 1.51538 9.69473 1.47617 9.73163 1.43754C9.78353 1.37987 9.84473 1.33778 9.92073 1.31933ZM15.4021 4.21345L15.4136 4.20939V4.19729C15.4004 4.1846 15.4032 4.1725 15.4136 4.15981V4.14655C15.4094 4.13842 15.405 4.1302 15.4007 4.12194C15.3895 4.1009 15.3782 4.07961 15.3687 4.0589C15.356 4.03295 15.3306 4.01277 15.3052 4.01104C15.2827 4.01104 15.2597 4.00931 15.2378 4.00585C15.1749 3.99663 15.1144 3.99893 15.0562 4.02546C15.0274 4.03893 14.9991 4.05356 14.9708 4.06818C14.9543 4.0767 14.9378 4.08522 14.9213 4.0935C14.894 4.10748 14.8667 4.12171 14.8393 4.13596C14.7933 4.15992 14.7471 4.18395 14.7005 4.20708C14.6734 4.21922 14.6457 4.22841 14.6181 4.23709C14.5834 4.24803 14.5639 4.24055 14.5431 4.21345L14.5321 4.20422C14.516 4.20422 14.5126 4.1846 14.5131 4.18058C14.5148 4.16154 14.5033 4.15405 14.4872 4.14713C14.4897 4.14404 14.4918 4.14176 14.4938 4.13965C14.4959 4.13742 14.4978 4.13537 14.4999 4.13271C14.5006 4.13105 14.5014 4.12909 14.5023 4.1268C14.5037 4.12353 14.5053 4.11958 14.5074 4.11484C14.4924 4.10734 14.4768 4.09927 14.486 4.07908L14.482 4.07332C14.468 4.06853 14.4695 4.06042 14.471 4.05244C14.4717 4.04889 14.4723 4.04537 14.4716 4.04218C14.4676 4.02719 14.4745 4.01969 14.4878 4.01335C14.4797 4.00585 14.4733 4.00124 14.4664 3.99663L14.4705 3.98683C14.4797 3.9701 14.4797 3.9701 14.4682 3.95396L14.4676 3.94473C14.4828 3.93052 14.4803 3.91486 14.4776 3.89776C14.4773 3.89613 14.4771 3.89449 14.4768 3.89283C14.4762 3.88707 14.4843 3.87957 14.486 3.87842C14.4843 3.85823 14.4832 3.84151 14.4832 3.82537C14.4641 3.81268 14.4641 3.81095 14.4716 3.78962L14.4739 3.77693C14.462 3.76213 14.4698 3.75286 14.4771 3.74422C14.4786 3.74243 14.4801 3.74066 14.4814 3.73887C14.4798 3.73466 14.4778 3.73057 14.4758 3.72656C14.4716 3.71792 14.4676 3.70966 14.4676 3.70139C14.4667 3.66077 14.4672 3.62053 14.4678 3.58035C14.4679 3.57034 14.4681 3.56033 14.4682 3.55031C14.4682 3.54529 14.4724 3.54056 14.4774 3.53504C14.4793 3.53296 14.4813 3.53077 14.4832 3.5284C14.4823 3.52669 14.4809 3.52449 14.4792 3.52194C14.4765 3.51763 14.473 3.51229 14.4705 3.50649C14.4768 3.50015 14.4832 3.49496 14.4912 3.48861C14.4745 3.47939 14.4653 3.46901 14.4745 3.44998C14.4785 3.44919 14.4821 3.44828 14.4855 3.44747C14.4894 3.4465 14.4928 3.44568 14.4953 3.44537C14.4942 3.43356 14.4933 3.42218 14.4924 3.41105C14.4907 3.39067 14.4891 3.37114 14.4872 3.35137C14.4953 3.35022 14.4987 3.34965 14.508 3.34792C14.49 3.33645 14.4923 3.32347 14.4947 3.3098C14.496 3.30285 14.4972 3.29572 14.4958 3.28852C14.4924 3.2907 14.4897 3.29267 14.4871 3.29449C14.4836 3.297 14.4805 3.2992 14.4768 3.30121C14.4745 3.28621 14.4739 3.27238 14.4739 3.25796C14.4733 3.24585 14.4733 3.23374 14.4785 3.22394C14.481 3.21896 14.4883 3.21637 14.4936 3.21445C14.4958 3.2137 14.4976 3.21305 14.4987 3.21241C14.497 3.19338 14.4958 3.17838 14.4953 3.15936C14.4693 3.13802 14.4658 3.12015 14.4895 3.09939L14.4832 3.08901C14.4677 3.08213 14.4653 3.06786 14.463 3.05411C14.4555 3.0149 14.4463 3.00425 14.418 2.97253C14.388 2.93793 14.35 2.92871 14.3096 2.92063C14.2652 2.91313 14.2214 2.92409 14.1793 2.93678C14.1277 2.95187 14.0823 2.98011 14.0375 3.00798C14.0292 3.01312 14.021 3.01824 14.0127 3.02327L14.0058 3.02962C13.9885 3.04768 13.9707 3.06524 13.9529 3.08279C13.944 3.09157 13.9351 3.10035 13.9263 3.10919C13.9223 3.11363 13.9187 3.11798 13.9152 3.12219C13.9101 3.12837 13.9052 3.13426 13.8997 3.13975C13.8882 3.15359 13.8767 3.16743 13.8646 3.18012C13.8398 3.20433 13.8092 3.22048 13.7775 3.23374C13.7441 3.24816 13.7095 3.24239 13.6801 3.23028C13.6628 3.22279 13.6437 3.21472 13.6317 3.22279C13.6082 3.23949 13.5852 3.23729 13.5613 3.23502C13.5588 3.23478 13.5563 3.23454 13.5539 3.23432C13.5488 3.23341 13.5442 3.23393 13.5394 3.23448C13.5381 3.23462 13.5367 3.23477 13.5354 3.2349C13.4414 3.24701 13.3636 3.28737 13.3082 3.36637C13.2777 3.41077 13.2581 3.45978 13.2483 3.51399C13.2439 3.53357 13.2425 3.5537 13.2412 3.5742C13.2405 3.58328 13.2399 3.59243 13.2391 3.60163C13.2375 3.6321 13.2361 3.66271 13.2346 3.69338C13.2318 3.75267 13.229 3.81221 13.2252 3.8715C13.2233 3.91571 13.2209 3.96043 13.2184 4.00515C13.2172 4.02751 13.216 4.04987 13.2149 4.07217C13.2126 4.14859 13.2098 4.22449 13.2071 4.30085L13.2068 4.30856C13.2033 4.37662 13.201 4.44522 13.1993 4.51388C13.1987 4.5245 13.1978 4.53516 13.1969 4.54583C13.1944 4.57519 13.1919 4.60479 13.1953 4.63438C13.2022 4.69491 13.2235 4.72663 13.2748 4.73647C13.3158 4.74395 13.3573 4.74565 13.3953 4.72608C13.4068 4.7204 13.418 4.71453 13.4291 4.70867C13.4428 4.70138 13.4564 4.69413 13.4708 4.68743C13.4991 4.67469 13.5224 4.65465 13.5454 4.6348C13.5505 4.63041 13.5556 4.62598 13.5607 4.62169C13.5642 4.61822 13.566 4.61305 13.5677 4.60784C13.5729 4.57501 13.5844 4.5456 13.6057 4.5185C13.6167 4.5058 13.6293 4.48964 13.6121 4.47117C13.61 4.46914 13.6112 4.4642 13.6124 4.4588C13.613 4.45658 13.6135 4.45432 13.6138 4.45215C13.6138 4.44998 13.6144 4.44753 13.6151 4.44518C13.6158 4.44259 13.6164 4.44015 13.6161 4.43835C13.6081 4.42403 13.6128 4.41074 13.6175 4.39772C13.6189 4.39393 13.6202 4.39019 13.6213 4.38645C13.6218 4.38419 13.6224 4.38216 13.6228 4.38031C13.6273 4.36286 13.6274 4.3623 13.6092 4.34665C13.6103 4.34591 13.6114 4.34513 13.6126 4.3443C13.6153 4.3425 13.6181 4.34056 13.6213 4.33857C13.5996 4.3183 13.6106 4.30127 13.6232 4.28174C13.6256 4.2779 13.6281 4.27398 13.6305 4.26996C13.603 4.26941 13.6043 4.25228 13.6055 4.23497C13.6056 4.23377 13.6057 4.23252 13.6057 4.23132C13.6057 4.22767 13.6057 4.22402 13.6057 4.22033C13.6056 4.20196 13.6055 4.18326 13.6075 4.16501C13.6079 4.15549 13.611 4.14627 13.6148 4.1348C13.6163 4.13028 13.6179 4.12541 13.6196 4.12003C13.6191 4.11916 13.6183 4.11811 13.6174 4.11689C13.613 4.11077 13.6055 4.10052 13.6161 4.08946C13.622 4.08275 13.6303 4.07756 13.6379 4.07279C13.6408 4.07101 13.6436 4.06928 13.6461 4.06755C13.6455 4.06353 13.6445 4.0598 13.6436 4.05622C13.6419 4.04952 13.6403 4.04338 13.6415 4.03699C13.642 4.01739 13.6386 4.00297 13.623 3.99086C13.6184 3.98683 13.6167 3.96895 13.6196 3.96606C13.6254 3.96146 13.6287 3.95538 13.632 3.94929C13.6361 3.94164 13.6402 3.93397 13.6495 3.92916C13.6582 3.92455 13.6617 3.91071 13.6541 3.8986C13.6484 3.88591 13.6443 3.87323 13.6415 3.85996C13.6358 3.83084 13.6368 3.83056 13.6626 3.82384C13.6637 3.80827 13.6657 3.79307 13.6674 3.77751C13.6648 3.77675 13.6614 3.77526 13.6574 3.77351C13.6553 3.77258 13.6531 3.77158 13.6507 3.77059C13.6515 3.76896 13.6521 3.76752 13.6527 3.76626C13.6541 3.76305 13.655 3.76104 13.657 3.76021C13.6599 3.75891 13.6629 3.75786 13.666 3.7568C13.671 3.75504 13.6761 3.75329 13.6801 3.7504C13.6872 3.74456 13.683 3.74036 13.6791 3.73646C13.6761 3.73345 13.6733 3.73061 13.6761 3.72734C13.6865 3.71368 13.686 3.69779 13.6856 3.68199C13.6853 3.67511 13.6852 3.66825 13.6859 3.6616L13.6887 3.64892C13.704 3.63222 13.7066 3.61079 13.709 3.59114C13.7095 3.58704 13.71 3.58303 13.7106 3.57915C13.7153 3.57469 13.7205 3.57074 13.7255 3.56697C13.7347 3.55997 13.7432 3.55356 13.7458 3.5457C13.7515 3.52139 13.7679 3.50775 13.7849 3.49354C13.7869 3.49191 13.7888 3.49027 13.7908 3.48861C13.8026 3.48023 13.8122 3.4733 13.8173 3.45863C13.8242 3.4419 13.834 3.42807 13.8461 3.41481C13.8502 3.41076 13.8555 3.40787 13.861 3.4049C13.8665 3.40196 13.8721 3.39893 13.8767 3.39462C13.9072 3.36983 13.9378 3.34792 13.9782 3.34388C13.9855 3.3436 13.993 3.34438 14.0003 3.34514C14.0083 3.34597 14.0162 3.34679 14.0237 3.34619C14.0519 3.34503 14.0686 3.36003 14.0825 3.38136C14.0946 3.39923 14.0963 3.41711 14.0963 3.43787C14.0963 3.51168 14.0963 3.58491 14.0952 3.65814C14.0951 3.66404 14.095 3.66999 14.095 3.67594C14.095 3.6968 14.0949 3.71773 14.09 3.73657C14.0874 3.7461 14.087 3.75572 14.0866 3.76528C14.086 3.77945 14.0855 3.79349 14.0779 3.80692C14.0759 3.81204 14.078 3.81879 14.0801 3.82549C14.081 3.82859 14.0819 3.83168 14.0825 3.83459C14.0828 3.83803 14.0836 3.84141 14.0843 3.84472C14.0857 3.85195 14.0872 3.85882 14.0848 3.86515C14.075 3.90264 14.0658 3.94127 14.0813 3.98048C14.0837 3.98683 14.0837 3.99374 14.0819 3.99893C14.0765 4.01862 14.0765 4.03865 14.0765 4.05861C14.0764 4.08367 14.0764 4.10864 14.0658 4.13271V4.14252C14.0658 4.17652 14.0658 4.21114 14.0675 4.24572C14.0677 4.25057 14.0679 4.25547 14.068 4.26036C14.0688 4.28446 14.0696 4.30884 14.0744 4.3328C14.0848 4.3853 14.1119 4.42736 14.1626 4.451C14.1665 4.45317 14.1693 4.45594 14.1733 4.45981C14.1757 4.46222 14.1785 4.46499 14.1822 4.46831C14.1707 4.47528 14.1605 4.48161 14.1506 4.48775C14.1416 4.49324 14.133 4.4986 14.124 4.50405C14.0381 4.55479 13.9522 4.60553 13.8651 4.65516C13.8308 4.67474 13.796 4.69394 13.7612 4.7132C13.716 4.73817 13.6708 4.7632 13.6265 4.78891C13.5361 4.8385 13.4471 4.88901 13.3587 4.9392C13.3484 4.94506 13.3381 4.95088 13.3279 4.9567C13.3002 4.9717 13.2731 4.98671 13.2465 5.00227C13.2356 5.0085 13.2256 5.01501 13.2157 5.02143C13.2063 5.02752 13.197 5.03357 13.1872 5.03916C13.167 5.05185 13.148 5.0634 13.1272 5.07549C13.1088 5.08648 13.0903 5.09682 13.0701 5.10781C13.0571 5.11511 13.044 5.12291 13.0309 5.13071C13.0244 5.13464 13.0179 5.13856 13.0114 5.14239C12.993 5.1357 12.9837 5.14567 12.9742 5.15583C12.9682 5.16225 12.9622 5.16876 12.9537 5.17125C12.9475 5.17319 12.9423 5.17744 12.9372 5.18168C12.9319 5.18607 12.9265 5.1905 12.9197 5.19258C12.8774 5.20444 12.8416 5.22845 12.8055 5.25269C12.7821 5.26839 12.7585 5.28423 12.7329 5.29692C12.6981 5.31451 12.6658 5.33695 12.6334 5.35948C12.617 5.37089 12.6005 5.38234 12.5836 5.39323C12.5661 5.40367 12.5489 5.41438 12.5315 5.42518C12.5249 5.42934 12.5182 5.43349 12.5115 5.43765C12.4274 5.48954 12.3432 5.54144 12.2602 5.59333C12.2287 5.61268 12.1982 5.63327 12.168 5.65368C12.1524 5.66425 12.1368 5.67478 12.1212 5.68498C12.1193 5.68623 12.1175 5.68738 12.1157 5.68854C12.1087 5.69297 12.1021 5.69717 12.093 5.70174C12.0927 5.70026 12.0923 5.69893 12.092 5.69763C12.0902 5.69011 12.089 5.6848 12.089 5.68041C12.089 5.67016 12.0892 5.65991 12.0895 5.64975C12.09 5.62949 12.0905 5.6094 12.089 5.58987C12.0867 5.56402 12.0904 5.54056 12.094 5.51715C12.095 5.51027 12.0961 5.5034 12.097 5.49642C12.0988 5.48479 12.0985 5.47315 12.0983 5.46124C12.0983 5.45727 12.0982 5.45321 12.0982 5.44915C12.098 5.44518 12.0978 5.4412 12.0976 5.43719C12.0964 5.41152 12.095 5.38506 12.1045 5.35865C12.1086 5.34249 12.1086 5.32347 12.1022 5.30731C12.0959 5.28797 12.097 5.27088 12.0981 5.25214C12.0989 5.23464 12.1007 5.2165 12.1024 5.19904C12.1053 5.16876 12.1083 5.13833 12.1068 5.10721C12.1065 5.09747 12.1087 5.08736 12.111 5.07706C12.1126 5.06967 12.1142 5.06219 12.1149 5.05476C12.1166 5.03075 12.1183 5.00674 12.1201 4.98269C12.1237 4.93269 12.1273 4.88259 12.1305 4.83273C12.1323 4.80734 12.134 4.78204 12.1358 4.75683C12.1406 4.68651 12.1454 4.61693 12.1518 4.54731C12.153 4.53715 12.1531 4.52681 12.1532 4.51651C12.1534 4.49126 12.1537 4.46623 12.1697 4.44407L12.1668 4.44065C12.1577 4.4347 12.1601 4.4281 12.1626 4.42103C12.1633 4.41914 12.164 4.4172 12.1645 4.41526C12.1656 4.4058 12.1685 4.39628 12.1714 4.38677C12.1757 4.37255 12.18 4.35843 12.1783 4.3449C12.1766 4.3328 12.1775 4.32112 12.1785 4.30949C12.1794 4.2973 12.1804 4.28525 12.1783 4.27283C12.1749 4.25611 12.1731 4.23534 12.1795 4.22153C12.1869 4.20708 12.1893 4.19328 12.1841 4.18289C12.1801 4.17291 12.1841 4.16821 12.1875 4.16414C12.189 4.16231 12.1905 4.16062 12.191 4.15866C12.1902 4.15611 12.1893 4.15363 12.1885 4.15121C12.1853 4.14157 12.1823 4.13282 12.1823 4.12406C12.1826 4.1113 12.1836 4.09842 12.1846 4.08552C12.1858 4.07045 12.1869 4.05537 12.1869 4.04045C12.1869 4.03605 12.1862 4.0315 12.1855 4.02703C12.1848 4.02271 12.1841 4.01847 12.1841 4.0145C12.1833 3.99715 12.1729 3.98601 12.1625 3.97496C12.1581 3.97022 12.1537 3.96549 12.1501 3.9603C12.1305 3.93089 12.0982 3.92224 12.0665 3.91705C12.0181 3.91186 11.9725 3.91532 11.9287 3.93724C11.8814 3.95972 11.8422 3.98855 11.8203 4.03699C11.8047 4.06881 11.8026 4.10112 11.8006 4.13442C11.8004 4.13673 11.8003 4.13904 11.8001 4.14136C11.7944 4.18921 11.7915 4.23709 11.7886 4.28608C11.784 4.33049 11.78 4.37546 11.7765 4.42043C11.7745 4.44564 11.7727 4.4709 11.7709 4.4962C11.7673 4.54504 11.7638 4.59403 11.7592 4.64302C11.759 4.64671 11.7589 4.65045 11.7588 4.65424C11.7584 4.67192 11.7581 4.69048 11.7448 4.70475V4.71338C11.7448 4.72409 11.7455 4.73467 11.7462 4.74528C11.7471 4.76034 11.7481 4.77539 11.7471 4.79067C11.7436 4.8385 11.7373 4.88578 11.7304 4.93366C11.7285 4.94839 11.7267 4.96316 11.7249 4.97789C11.7147 5.05989 11.7045 5.14156 11.6923 5.2237C11.6831 5.28944 11.6641 5.35173 11.6133 5.40131C11.5632 5.45205 11.505 5.48317 11.4335 5.48608C11.3937 5.48839 11.3654 5.46932 11.3499 5.4365L11.3485 5.43363C11.3339 5.40335 11.3188 5.37195 11.3199 5.33728C11.3199 5.32901 11.3202 5.32089 11.3206 5.31285C11.321 5.30237 11.3214 5.29203 11.3211 5.28192C11.3208 5.27268 11.3195 5.26359 11.3183 5.25459C11.315 5.23095 11.3119 5.20786 11.3256 5.1845C11.3272 5.18145 11.3267 5.17711 11.3262 5.17268C11.3259 5.17042 11.3256 5.16816 11.3256 5.16603C11.3256 5.16114 11.3255 5.15634 11.3254 5.15153C11.325 5.1405 11.3246 5.1296 11.3262 5.11875C11.3279 5.09368 11.3309 5.06907 11.3341 5.04359L11.3349 5.03745C11.3372 5.02475 11.3401 5.0115 11.3464 4.9994C11.3527 4.98324 11.3522 4.96884 11.3464 4.95268C11.3454 4.95037 11.344 4.94806 11.3427 4.94575C11.3403 4.94174 11.3379 4.93767 11.3372 4.93366C11.3326 4.90794 11.3371 4.88333 11.3418 4.85808C11.343 4.85161 11.3442 4.8451 11.3453 4.8385C11.3466 4.83305 11.3488 4.82719 11.3509 4.82142C11.3524 4.8174 11.3539 4.81348 11.3551 4.80969C11.3615 4.78573 11.3676 4.76209 11.3736 4.73877C11.3757 4.73065 11.3778 4.72257 11.3799 4.71453C11.3822 4.70475 11.3851 4.69376 11.3919 4.68683C11.4116 4.66726 11.4156 4.64477 11.419 4.62053C11.4214 4.6119 11.426 4.60266 11.4294 4.59574C11.434 4.58507 11.4404 4.57533 11.4468 4.56559C11.4572 4.54952 11.4676 4.53359 11.4698 4.51388L11.4733 4.50866C11.494 4.49236 11.5059 4.47048 11.5176 4.44892C11.5195 4.44536 11.5215 4.44185 11.5234 4.43835C11.5269 4.43197 11.5321 4.42796 11.5372 4.42449C11.5597 4.40949 11.5805 4.39162 11.5914 4.36623C11.5946 4.35884 11.5989 4.35187 11.6032 4.34485C11.6106 4.3328 11.6181 4.32066 11.6203 4.3057C11.6224 4.29531 11.6252 4.28506 11.6279 4.27486C11.6332 4.25505 11.6385 4.23534 11.6393 4.21516C11.6422 4.18806 11.6393 4.15462 11.6105 4.14078C11.5885 4.12983 11.5597 4.12233 11.5361 4.12637C11.4698 4.1379 11.4029 4.15116 11.3499 4.19845C11.3453 4.20306 11.3378 4.20653 11.3314 4.20939C11.2911 4.23418 11.2507 4.26128 11.2219 4.29877C11.1828 4.3491 11.1469 4.40252 11.1112 4.45557C11.1031 4.46753 11.0951 4.47948 11.087 4.4914C11.0472 4.54962 11.0253 4.61592 11.0057 4.68111C10.985 4.74395 10.9717 4.80969 10.963 4.87428C10.9527 4.93652 10.9429 4.9988 10.9417 5.06053C10.9413 5.08399 10.9384 5.10749 10.9356 5.13099C10.9345 5.13976 10.9334 5.14858 10.9325 5.1574C10.9315 5.16257 10.9305 5.16769 10.9294 5.17277C10.9266 5.18639 10.9238 5.19955 10.9238 5.21216C10.9238 5.22693 10.9254 5.24101 10.9271 5.25495C10.9286 5.26881 10.9302 5.28256 10.9302 5.29692C10.9314 5.37823 10.9302 5.46129 10.929 5.54259C10.929 5.60774 10.9394 5.66942 10.9602 5.73C10.989 5.81015 11.0507 5.85336 11.1227 5.88047C11.1804 5.9018 11.2415 5.9018 11.302 5.8897C11.3088 5.88799 11.3157 5.88601 11.3226 5.88398C11.3439 5.87779 11.3654 5.87151 11.3845 5.87414C11.4144 5.8776 11.4369 5.86782 11.4606 5.85567C11.4858 5.84307 11.511 5.8373 11.5384 5.83102L11.5476 5.82742C11.5598 5.81906 11.572 5.81052 11.5843 5.80198C11.611 5.78337 11.6378 5.76467 11.6647 5.74727C11.6704 5.74265 11.6785 5.73919 11.6866 5.74094C11.6906 5.74149 11.694 5.75188 11.694 5.75825C11.6958 5.7836 11.6958 5.80779 11.6958 5.83314C11.6958 5.85567 11.6955 5.87853 11.6952 5.90073C11.6949 5.92174 11.6946 5.94215 11.6946 5.96122C11.676 5.97438 11.6577 5.98712 11.6398 5.99968C11.5989 6.02826 11.5596 6.05576 11.5211 6.08466C11.4719 6.12106 11.4237 6.15816 11.3754 6.19526C11.3473 6.21686 11.3193 6.23846 11.2911 6.25986C11.2479 6.29276 11.204 6.32506 11.1591 6.35616C11.1329 6.37556 11.1066 6.39416 11.0803 6.41276C11.0597 6.42746 11.039 6.44216 11.0184 6.45716C10.975 6.48876 10.932 6.52076 10.8889 6.55286C10.8582 6.57576 10.8274 6.59866 10.7964 6.62146C10.779 6.63416 10.7614 6.64666 10.7438 6.65906C10.7126 6.68116 10.6814 6.70316 10.6512 6.72636C10.6308 6.74096 10.6108 6.75796 10.5916 6.77426C10.588 6.77736 10.5844 6.78046 10.5808 6.78346C10.5531 6.80726 10.5253 6.82996 10.4978 6.85256C10.4853 6.86276 10.4728 6.87296 10.4603 6.88326C10.4422 6.89796 10.4237 6.91236 10.4053 6.92676C10.392 6.93706 10.3788 6.94726 10.3658 6.95766C10.3297 6.98656 10.2943 7.01586 10.2586 7.04566C10.2401 7.06096 10.2215 7.07646 10.2027 7.09196C10.1872 7.10466 10.171 7.11696 10.1547 7.12946C10.1345 7.14476 10.1142 7.16016 10.0954 7.17616C10.072 7.19576 10.0498 7.21636 10.0277 7.23696C10.0107 7.25286 9.99363 7.26866 9.97613 7.28396C9.95263 7.30376 9.92903 7.32316 9.90533 7.34256C9.87103 7.37076 9.83653 7.39906 9.80203 7.42876C9.79023 7.43876 9.77843 7.44876 9.76663 7.45876C9.66363 7.54626 9.56033 7.63396 9.45903 7.72336C9.40833 7.76836 9.35943 7.81506 9.31013 7.86206C9.28993 7.88136 9.26963 7.90076 9.24913 7.92006C9.23863 7.93006 9.22813 7.94026 9.21763 7.95046C9.18653 7.98056 9.15513 8.01106 9.12233 8.03996C9.04453 8.11086 8.97133 8.18706 8.90553 8.26886C8.88713 8.29136 8.87043 8.31566 8.85423 8.34036C8.84853 8.34946 8.84483 8.35986 8.84123 8.37016C8.83933 8.37546 8.83743 8.38086 8.83523 8.38596C8.82663 8.41016 8.83063 8.43496 8.83463 8.45976C8.84443 8.53816 8.88073 8.59876 8.95743 8.63156C9.00583 8.65236 9.05483 8.65236 9.10443 8.65126C9.14133 8.65066 9.16843 8.63506 9.19383 8.61196C9.20753 8.59826 9.22203 8.58466 9.23653 8.57106C9.24813 8.56016 9.25973 8.54926 9.27103 8.53816C9.31433 8.49666 9.35813 8.45516 9.40253 8.41306C9.40493 8.40956 9.40783 8.40626 9.41073 8.40296C9.41263 8.40076 9.41453 8.39856 9.41633 8.39636C9.43013 8.38306 9.44283 8.36986 9.45553 8.35536C9.45793 8.35286 9.46053 8.35026 9.46323 8.34756C9.46773 8.34306 9.47253 8.33836 9.47683 8.33286L9.48013 8.32886C9.51483 8.28636 9.55023 8.24286 9.59223 8.20486C9.63683 8.16246 9.67943 8.11766 9.72183 8.07306C9.73473 8.05946 9.74763 8.04596 9.76053 8.03246C9.76633 8.02646 9.77213 8.02056 9.77803 8.01466C9.78683 8.00576 9.79563 7.99686 9.80433 7.98746C9.81523 7.97596 9.82623 7.96386 9.83663 7.95056C9.84063 7.94576 9.84473 7.94006 9.84873 7.93426C9.85333 7.92776 9.85793 7.92126 9.86253 7.91596L9.92593 7.85606C9.93683 7.84516 9.94743 7.83426 9.95793 7.82346C9.98093 7.79986 10.0035 7.77666 10.0279 7.75456C10.0457 7.73776 10.0643 7.72236 10.0827 7.70716C10.0979 7.69466 10.1128 7.68216 10.1271 7.66916C10.14 7.65776 10.1509 7.64466 10.1617 7.63186C10.1682 7.62406 10.1746 7.61646 10.1813 7.60916C10.189 7.60156 10.1967 7.59406 10.2043 7.58666C10.2155 7.57566 10.2266 7.56486 10.2372 7.55386C10.2399 7.55116 10.2427 7.54836 10.2455 7.54536C10.251 7.53966 10.2564 7.53386 10.2614 7.52966C10.3162 7.48586 10.3715 7.44146 10.424 7.39706C10.4696 7.35916 10.5144 7.32146 10.5592 7.28376C10.588 7.25946 10.6168 7.23516 10.646 7.21076C10.6531 7.20506 10.6602 7.19936 10.6674 7.19376C10.7338 7.14076 10.7994 7.08856 10.8645 7.03486C10.8883 7.01536 10.9117 6.99536 10.9351 6.97546C10.9627 6.95196 10.9903 6.92856 11.0184 6.90576C11.0562 6.87486 11.0953 6.84436 11.1341 6.81406C11.1432 6.80696 11.1523 6.79976 11.1614 6.79266C11.1707 6.78546 11.1801 6.77826 11.1896 6.77096C11.2094 6.75586 11.2293 6.74066 11.2484 6.72466C11.3084 6.67856 11.3689 6.63126 11.4294 6.58336C11.4498 6.56796 11.47 6.55246 11.4902 6.53686C11.5259 6.50926 11.5617 6.48166 11.5989 6.45486C11.6198 6.44036 11.6419 6.42786 11.6656 6.41436C11.6759 6.40846 11.6865 6.40246 11.6975 6.39596V6.47616C11.6972 6.50236 11.6965 6.52846 11.6958 6.55456C11.6951 6.58066 11.6944 6.60676 11.694 6.63296V7.36246C11.694 7.36446 11.6941 7.36656 11.6942 7.36856C11.6945 7.38016 11.6949 7.39116 11.6831 7.40046V7.41486C11.6914 7.44466 11.6891 7.47486 11.6867 7.50536C11.686 7.51496 11.6852 7.52456 11.6848 7.53426V7.61846C11.6848 7.63976 11.6848 7.66226 11.6837 7.68416C11.6835 7.68736 11.6831 7.69056 11.6827 7.69386C11.682 7.70076 11.6812 7.70776 11.6819 7.71476C11.6871 7.76716 11.6854 7.81856 11.6808 7.87156C11.6761 7.92116 11.6749 7.97166 11.6737 8.02246C11.6732 8.04076 11.6728 8.05906 11.6722 8.07746C11.671 8.10166 11.6704 8.12586 11.6704 8.14956C11.6701 8.16696 11.6698 8.18436 11.6696 8.20196C11.669 8.24546 11.6684 8.28916 11.6664 8.33236C11.6664 8.36656 11.6649 8.40076 11.6633 8.43496C11.6625 8.45206 11.6618 8.46916 11.6612 8.48626C11.6595 8.56186 11.6722 8.63386 11.6917 8.70656C11.7154 8.79706 11.773 8.85016 11.8618 8.87146C11.8645 8.87196 11.8669 8.87316 11.8692 8.87416C11.8717 8.87526 11.8741 8.87636 11.8768 8.87666H11.9956C12.0069 8.86976 12.0184 8.86326 12.0298 8.85666C12.052 8.84396 12.074 8.83136 12.0941 8.81726C12.1103 8.80456 12.1236 8.78726 12.1351 8.76996C12.1391 8.76456 12.1413 8.75806 12.1434 8.75156C12.1456 8.74506 12.1477 8.73856 12.1518 8.73306C12.1577 8.72606 12.1648 8.72046 12.172 8.71476C12.1761 8.71156 12.1802 8.70836 12.1841 8.70486L12.1777 8.69906C12.1524 8.68636 12.1518 8.68236 12.1731 8.66276L12.1777 8.65636C12.17 8.63586 12.1831 8.62276 12.1974 8.60846L12.199 8.60676C12.1871 8.59996 12.178 8.59596 12.1639 8.58976C12.1734 8.57466 12.1645 8.56846 12.1556 8.56216C12.1493 8.55766 12.1427 8.55296 12.142 8.54456C12.1426 8.54376 12.1432 8.54296 12.1438 8.54226C12.149 8.53556 12.1543 8.52886 12.1558 8.51746C12.1562 8.51576 12.1564 8.51406 12.1567 8.51226C12.1592 8.49766 12.1623 8.47886 12.1869 8.47416C12.1797 8.46936 12.1737 8.46566 12.1682 8.46246C12.1646 8.46036 12.1613 8.45836 12.1581 8.45626C12.1697 8.43886 12.1603 8.43116 12.1514 8.42386C12.1446 8.41826 12.1381 8.41296 12.1408 8.40386C12.1396 8.40516 12.1384 8.40656 12.1372 8.40796C12.1325 8.41326 12.1279 8.41846 12.127 8.41706C12.1201 8.41416 12.112 8.40846 12.1103 8.40266C12.1074 8.38816 12.1069 8.37286 12.1065 8.35956C12.1064 8.35696 12.1063 8.35436 12.1062 8.35196C12.1131 8.34916 12.1184 8.34716 12.1249 8.34476C12.1267 8.34406 12.1285 8.34346 12.1305 8.34276C12.1259 8.33726 12.1221 8.33356 12.1195 8.33116C12.1188 8.33046 12.1182 8.32996 12.1178 8.32946C12.127 8.31796 12.1345 8.30806 12.1408 8.29656C12.1472 8.28676 12.1483 8.27756 12.1397 8.26656C12.1259 8.24636 12.1212 8.22216 12.1195 8.19856C12.1178 8.18586 12.116 8.17316 12.1132 8.15706C12.1084 8.16106 12.1045 8.16356 12.1003 8.16606C12.0981 8.16756 12.0957 8.16906 12.093 8.17086C12.0913 8.16766 12.0891 8.16436 12.0869 8.16096C12.0817 8.15286 12.0764 8.14466 12.078 8.13856C12.0783 8.13716 12.0787 8.13566 12.079 8.13416C12.0828 8.11796 12.0864 8.10226 12.0774 8.08326C12.0838 8.08476 12.088 8.08616 12.0912 8.08716C12.0928 8.08766 12.0941 8.08806 12.0953 8.08836C12.1011 8.07456 12.098 8.06176 12.0949 8.04916C12.0922 8.03816 12.0895 8.02736 12.093 8.01636L12.0878 8.00886C12.0704 7.99986 12.0779 7.99046 12.0855 7.98106C12.0867 7.97956 12.0879 7.97806 12.089 7.97656C12.0809 7.97486 12.074 7.97306 12.0653 7.97076C12.0701 7.95896 12.0749 7.94776 12.0793 7.93776C12.0806 7.93466 12.082 7.93166 12.0832 7.92866C12.0709 7.91646 12.0587 7.90466 12.0455 7.89196L12.0423 7.88886C12.0632 7.87466 12.0573 7.86116 12.0514 7.84746C12.0497 7.84346 12.0479 7.83936 12.0469 7.83526C12.0503 7.83346 12.0536 7.83166 12.0567 7.83006C12.0603 7.82816 12.0637 7.82646 12.0665 7.82486C12.0659 7.82296 12.0653 7.82106 12.0647 7.81906C12.0614 7.80806 12.0583 7.79786 12.0543 7.78796C12.0497 7.79086 12.0452 7.79376 12.0365 7.79776C12.0361 7.79136 12.0358 7.78556 12.0356 7.77996C12.0351 7.77046 12.0347 7.76166 12.0336 7.75226C12.0429 7.74936 12.0503 7.74706 12.0601 7.74476C12.0574 7.73976 12.0548 7.73516 12.0522 7.73066C12.0475 7.72256 12.0431 7.71486 12.0394 7.70666C12.0313 7.68816 12.0336 7.67676 12.0526 7.66576C12.0676 7.65766 12.0665 7.64726 12.0601 7.63456C12.0553 7.62436 12.0509 7.61406 12.0467 7.60406C12.0423 7.59376 12.038 7.58376 12.0336 7.57466C12.0366 7.56646 12.0404 7.55876 12.0441 7.55116C12.0561 7.52616 12.0677 7.50236 12.0492 7.47136L12.0613 7.46796C12.0586 7.46456 12.0562 7.46156 12.054 7.45886C12.0471 7.45046 12.0422 7.44426 12.0365 7.43506C12.0441 7.43436 12.05 7.43306 12.0551 7.43196C12.0577 7.43136 12.0601 7.43086 12.0624 7.43046C12.0671 7.41186 12.0556 7.40716 12.0456 7.40306C12.0432 7.40196 12.0408 7.40106 12.0388 7.39996C12.0393 7.39296 12.0383 7.38556 12.0374 7.37826C12.0347 7.35806 12.0322 7.33886 12.0601 7.33416C12.0594 7.32596 12.0584 7.31796 12.0575 7.31026C12.0555 7.29356 12.0536 7.27796 12.0543 7.26266C12.0551 7.25476 12.0549 7.24686 12.0546 7.23906C12.0541 7.22346 12.0536 7.20806 12.0613 7.19346L12.059 7.18486C12.05 7.17676 12.0512 7.16796 12.0524 7.15886C12.0528 7.15566 12.0532 7.15236 12.0532 7.14906C12.0532 7.13066 12.0543 7.11216 12.0555 7.09426C12.0586 7.07056 12.0581 7.04716 12.0577 7.02376C12.0571 6.99436 12.0566 6.96496 12.063 6.93516C12.0653 6.92186 12.0642 6.90336 12.0567 6.89306C12.0492 6.88206 12.0526 6.87116 12.0578 6.86946C12.0722 6.86296 12.0684 6.85026 12.0659 6.84196C12.0657 6.84126 12.0655 6.84066 12.0653 6.84006C12.064 6.83306 12.0634 6.82606 12.0629 6.81896C12.0624 6.81356 12.062 6.80826 12.0613 6.80306C12.0571 6.78296 12.0579 6.76286 12.0588 6.74306C12.0593 6.72996 12.0599 6.71716 12.059 6.70446C12.0577 6.69206 12.0601 6.67966 12.0625 6.66736C12.0664 6.64706 12.0704 6.62686 12.0578 6.60646L12.0601 6.59836C12.0694 6.58166 12.0688 6.56496 12.0578 6.54876C12.0555 6.54486 12.0547 6.53976 12.0539 6.53436C12.0536 6.53196 12.0532 6.52946 12.0526 6.52686C12.0711 6.53266 12.0757 6.51826 12.0705 6.51136C12.0531 6.49056 12.0604 6.47136 12.0677 6.45246C12.0691 6.44876 12.0705 6.44516 12.0717 6.44156C12.078 6.41906 12.0791 6.40066 12.0624 6.38736C12.063 6.37996 12.0652 6.37286 12.0673 6.36596C12.0721 6.35026 12.0766 6.33566 12.0601 6.32166C12.0682 6.30946 12.0757 6.29796 12.0803 6.29046C12.0792 6.28576 12.0779 6.28176 12.0767 6.27806C12.0749 6.27226 12.0734 6.26736 12.0734 6.26276C12.0728 6.24436 12.0734 6.22526 12.0757 6.20746C12.0763 6.20136 12.0774 6.19526 12.0785 6.18916C12.0807 6.17756 12.0828 6.16616 12.0809 6.15556C12.0742 6.13146 12.0889 6.12106 12.1032 6.11096C12.105 6.10966 12.1068 6.10836 12.1086 6.10716C12.1136 6.10326 12.1197 6.10006 12.1257 6.09696C12.1359 6.09146 12.1461 6.08606 12.1512 6.07766C12.1624 6.05956 12.1772 6.04976 12.193 6.0392C12.1943 6.03841 12.1955 6.03758 12.1967 6.03675C12.2109 6.02669 12.2248 6.01658 12.2386 6.00651C12.2764 5.97913 12.3136 5.95208 12.3524 5.92719C12.364 5.92008 12.3749 5.91214 12.3858 5.90429C12.4074 5.88864 12.4287 5.87317 12.4545 5.86435C12.4592 5.86209 12.4641 5.85872 12.4692 5.85521C12.4758 5.85069 12.4827 5.84593 12.4902 5.84302C12.4968 5.8397 12.5025 5.83383 12.5084 5.82779C12.5138 5.82225 12.5193 5.81657 12.5259 5.81246C12.6009 5.76518 12.6775 5.7173 12.7542 5.67058C12.809 5.6354 12.8649 5.60026 12.9197 5.56739C12.9595 5.54444 12.9985 5.52149 13.0378 5.49836C13.0548 5.48834 13.0719 5.47828 13.0892 5.46817C13.1589 5.42666 13.2298 5.38515 13.299 5.3448C13.3302 5.32712 13.3616 5.30957 13.3929 5.29212C13.4259 5.27365 13.4587 5.25532 13.491 5.23695C13.5214 5.21913 13.5518 5.20158 13.5823 5.18395C13.5953 5.17647 13.6082 5.16899 13.6213 5.16141C13.6365 5.15273 13.6521 5.14502 13.6676 5.13736C13.6809 5.13076 13.6942 5.1242 13.7072 5.11704C13.7428 5.09825 13.7782 5.07849 13.8134 5.05887C13.8323 5.04839 13.8511 5.03791 13.8697 5.02766C13.9027 5.01044 13.9357 4.99331 13.9686 4.97613C14.0704 4.92313 14.172 4.87017 14.2739 4.81662C14.2796 4.81362 14.2853 4.81061 14.2911 4.80757C14.3242 4.79016 14.3581 4.77243 14.3915 4.7572C14.4877 4.71453 14.584 4.67187 14.6838 4.63438C14.776 4.5992 14.8706 4.56864 14.9634 4.53867C14.9773 4.53415 14.9912 4.52976 15.005 4.52542C15.0703 4.50492 15.1345 4.48479 15.194 4.44813C15.2071 4.44033 15.2198 4.43165 15.2325 4.42293C15.2405 4.41748 15.2486 4.41194 15.2568 4.40663C15.2926 4.38068 15.3231 4.35011 15.3462 4.31202C15.3484 4.30898 15.3515 4.30588 15.3545 4.30284C15.3601 4.29725 15.3656 4.29166 15.3663 4.28608C15.3679 4.26969 15.3767 4.25727 15.3853 4.24512C15.3925 4.23506 15.3995 4.22523 15.4021 4.21345Z"
              fill="white"
              fillOpacity="0.8"
            />
          </g>
        </svg>
      </div>
    </header>
  );
}
