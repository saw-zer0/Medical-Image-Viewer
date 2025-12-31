import { Button } from "@ohif/ui/src/components"
import React, { useState } from "react"
import { useEffect } from "react"
// import LCCIcon from "../assets/svg/LCC.svg.png"
// import LCCIcon from "../assets/svg/Vector-3.png"
// import RCCIcon from "../assets/svg/Vector-5.png"
// import LMLOIcon from "../assets/svg/Vector.png"
// import RMLOIcon from "../assets/svg/Vector-1.png"

const MammoHPPanel = ({
  setStage,
  protocols,
  setProtocols,
  setModalOpen,
  setCurrentGridSize,
  extractStageFromProtocol,
}) => {
  // Fetch protocols from local storage
  // combines them with pre-existing protocols
  // loops through protocols
  // create buttons with each protocol
  // each buttons sets stage using setStage([...stage from protocol])

  const defaultProtocols = [
    {
      cols: 2,
      protocolName: "LCCRCC",
      rows: 1,
      viewport_0: {
        laterality: "L",
        position: "CC"
      },
      viewport_1: {
        laterality: "R",
        position: "CC"
      },
    },
    {
      cols: 2,
      protocolName: "LMLORMLO",
      rows: 1,
      viewport_0: {
        laterality: "L",
        position: "MLO"
      },
      viewport_1: {
        laterality: "R",
        position: "MLO"
      },
    },
    {
      cols: 2,
      protocolName: "LCCLMLO",
      rows: 1,
      viewport_0: {
        laterality: "L",
        position: "CC"
      },
      viewport_1: {
        laterality: "L",
        position: "MLO"
      },
    },
    {
      cols: 2,
      protocolName: "RMLORCC",
      rows: 1,
      viewport_0: {
        laterality: "R",
        position: "MLO"
      },
      viewport_1: {
        laterality: "R",
        position: "CC"
      },
    }
  ]

  const iconsMap = {
    LCC: (h, w) => (
      <svg width={w} height={h} viewBox="0 0 45 95" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M31.0939 14.6002C23.2997 6.37302 12.8946 1.55905 1.95267 1.04577C1.45017 1.02219 1 1.4348 1 2L1.00001 93C1.00001 93.5652 1.45018 93.9778 1.95267 93.9542C12.8946 93.4409 23.2997 88.627 31.0939 80.3998C39.3519 71.683 44 59.8495 44 47.5C44 35.1505 39.3519 23.317 31.0939 14.6002Z" stroke="#3A3F99" stroke-width="2" />
      </svg>
    )
    ,
    RCC: (h, w) => (
      <svg width={w} height={h} viewBox="0 0 45 95" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.9061 14.6002C21.7003 6.37302 32.1054 1.55905 43.0473 1.04577C43.5498 1.02219 44 1.4348 44 2L44 93C44 93.5652 43.5498 93.9778 43.0473 93.9542C32.1054 93.4409 21.7003 88.627 13.9061 80.3998C5.64812 71.683 0.999998 59.8495 0.999998 47.5C0.999997 35.1505 5.64812 23.317 13.9061 14.6002Z" stroke="#3A3F99" stroke-width="2" />
      </svg>

    ),
    RMLO: (h, w) => (
      <svg width={w} height={h} viewBox="0 0 47 77" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30.9607 1C30.3916 1 29.9851 1.51606 30.1477 2.11812C30.9607 5.04243 31.8549 15.9656 25.6766 20.18C19.417 24.3945 -5.62148 41.2523 4.29634 62.1525C8.36103 70.7534 16.7343 76 25.6766 76H44.3741C45.2684 76 46 75.2259 46 74.1938V2.80619C46 1.86009 45.2684 1 44.3741 1H30.9607V1Z" stroke="#3A3F99" stroke-width="2" stroke-miterlimit="10" />
      </svg>

    ),
    LMLO: (h, w) => (
      <svg width={w} height={h} viewBox="0 0 47 77" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.0393 1C16.6084 1 17.0149 1.51606 16.8523 2.11812C16.0393 5.04243 15.1451 15.9656 21.3234 20.18C27.583 24.3945 52.6215 41.2523 42.7037 62.1525C38.639 70.7534 30.2657 76 21.3234 76H2.62587C1.73164 76 1 75.2259 1 74.1938V2.80619C1 1.86009 1.73164 1 2.62587 1H16.0393V1Z" stroke="#3A3F99" stroke-width="2" stroke-miterlimit="10" />
      </svg>

    ),
  }

  const getSvg = (icon, props = {}) => {
    console.log(icon, "icon")
    return React.createElement(icon, props)

  }

  const handleClick = (protocol) => {
    console.log(protocol)
    const { rows, cols } = protocol
    const newStage = []
    for (let i = 0; i < rows * cols; i++) {
      newStage.push(protocol[`viewport_${i}`])
    }
    setCurrentGridSize({ rows, cols })
    setStage(newStage)
  }

  useEffect(() => {
    handleClick({
      cols: 1,
      protocolName: "LCCRCC",
      rows: 1,
      viewport_0: {
        laterality: "L",
        position: "CC"
      },
    },
    )
    const userProtocols = JSON.parse(localStorage.getItem("protocols")) || [];
    setProtocols([...userProtocols, ...defaultProtocols])
  }, [])

  useEffect(() => {
    console.log(protocols, "protocols")
  }, [protocols])


  return (
    <div
      className="flex flex-row space-between w-full text-white "
    >
      <Button
        onClick={() => {
          setModalOpen(true)
        }}
        style={{
          width: "100px",
          height: "100px",
        }}
        className="flex flex-col justify-center items-center m-2"
        color="black"
        variant="outlined"
      >
        <div className="text-4xl">+</div>
        New Protocol
      </Button>
      <div className={`flex flex-row flex-wrap justify-center w-full`}>
        {
          protocols.map((protocol, index) => {
            const stages = extractStageFromProtocol(protocol)

            return (
              <div
                key={index}
                className="flex flex-col justify-center items-center"
              >
                <Button
                  style={{
                    width: "110px",
                    height: "110px",
                    display: "grid",
                  }}
                  className="flex flex-row justify-center items-center m-2"
                  color="black"
                  variant="outlined"
                  onClick={() => handleClick(protocol)}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${protocol.cols}, 1fr)`,
                      gridTemplateRows: `repeat(${protocol.rows}, 1fr)`,
                    }}
                  >
                    {stages.map((elem, index) => {
                      let stage
                      if (elem) {
                        stage = `${elem.laterality}${elem.position}`
                        return (
                          <div
                            key={index}
                            style={{
                              height: `${(1 / protocol.rows) * 100}%`,
                              width: `${(1 / protocol.cols) * 100}%`
                            }}
                          >
                            {/* {getSvg(iconsMap[stage])} */}
                            {/* <img src={vector} /> */}
                            {iconsMap[stage](90 / protocol.rows, 95 / protocol.cols)}
                          </div>
                        )
                      }
                    })}
                  </div>
                </Button>
                {protocol.protocolName}
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default MammoHPPanel;
