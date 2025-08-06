import { useState } from "react";
import "./App.css";
import Button from "./ui/Button";
import {
  SunDim,
  Sun,
  Table2,
  Search,
  Mic,
  Moon,
  Rewind,
  SkipForward,
  FastForward,
  VolumeX,
  Volume1,
  Volume2,
} from "lucide-react";
import { Globe, ChevronUp, Option, Command } from "lucide-react";
function App() {
  function Row({ children }) {
    return <div className="flex gap-1">{children}</div>;
  }

  return (
    <div className="flex-column h-fit w-fit space-y-1 rounded-lg bg-neutral-800 p-2">
      <Row>
        {`Esc f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 O`
          .split(" ")
          .map((value, index) => {
            if (value === "Esc") {
              return (
                <Button
                  key={value}
                  mainLeft
                  main={value}
                  width={"60px"}
                  special={true}
                />
              );
            }
            const subIcons = [
              SunDim,
              Sun,
              Table2,
              Search,
              Mic,
              Moon,
              Rewind,
              SkipForward,
              FastForward,
              VolumeX,
              Volume1,
              Volume2,
            ];
            return (
              <Button key={value} main={value} sub={subIcons[index - 1]} />
            );
          })}
      </Row>
      <Row>
        {`\` 1 2 3 4 5 6 7 8 9 0 - = Backspace`
          .split(" ")
          .map((value, index) => {
            const subValues = "~!@#$%^&*()_+";
            if (value === "Backspace") {
              return (
                <Button
                  key={value}
                  main={value}
                  width={"60px"}
                  special={true}
                />
              );
            } else
              return (
                <Button
                  key={value}
                  main={value}
                  sub={subValues.split("")[index]}
                />
              );
          })}
      </Row>
      <Row>
        {`Tab q w e r t y u i o p [ ] \\`.split(" ").map((value) => {
          if (value === "Tab") {
            return (
              <Button
                key={value}
                mainLeft
                main={value}
                width={"60px"}
                special={true}
              />
            );
          }
          return <Button key={value} main={value} />;
        })}
      </Row>
      <Row>
        {`CapsLK a s d f g h j k l ; ' Enter`.split(" ").map((value) => {
          if (value === "CapsLK" || value === "Enter") {
            return (
              <Button
                key={value}
                mainLeft={value === "CapsLK"}
                mainRight={value === "Enter"}
                main={value}
                width={"72px"}
                special={true}
              />
            );
          }
          return <Button key={value} main={value} />;
        })}
      </Row>
      <Row>
        {`LShift z x c v b n m , . / RShift`.split(" ").map((value, index) => {
          if (value === "LShift" || value === "RShift") {
            return (
              <Button
                key={value + index}
                mainLeft={value === "LShift"}
                mainRight={value === "RShift"}
                main={(value = "Shift")}
                width={"94px"}
                special={true}
              />
            );
          }
          return <Button key={value} main={value} />;
        })}
      </Row>
      <Row>
        {`fn,control,option,command, ,command,option`
          .split(",")
          .map((value, index) => {
            if (value === "command") {
              return (
                <Button
                  key={value + index}
                  main={value}
                  subRight={index < 4}
                  sub={Command}
                  width={"50px"}
                  special={true}
                />
              );
            }
            if (value === " ") {
              return (
                <Button
                  key={value + index}
                  main={value}
                  width={"215px"}
                  special={true}
                />
              );
            }
            const subIcons = [Globe, ChevronUp, Option, "", "", "", Option];
            return (
              <Button
                key={value + index}
                main={value}
                sub={subIcons[index]}
                subRight={index < 4}
                special={true}
              />
            );
          })}

        <div className="flex h-10 flex-col justify-end">
          <Button key={"◄"} main={"◄"} height={"18px"} special={true} />
        </div>
        <div className="h-10 space-y-1">
          <Button key={"▲"} main={"▲"} height={"18px"} special={true} />
          <Button key={"▼"} main={"▼"} height={"18px"} special={true} />
        </div>
        <div className="flex h-10 flex-col justify-end">
          <Button key={"►"} main={"►"} height={"18px"} special={true} />
        </div>
      </Row>
    </div>
  );
}

export default App;
