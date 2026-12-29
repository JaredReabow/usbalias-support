"use strict";

// Use only the selected options. Keep all steps local and render plain text.
(() => {
  const guide = document.getElementById("fix-guide");
  const version = document.getElementById("fix-version");
  const topic = document.getElementById("fix-topic");
  const result = document.getElementById("fix-result");

  // Only mention controls available in the installed version.
  function instructions() {
    const classic = version.value === "1.4";
    const health = version.value === "1.5.1";
    switch (topic.value) {
      case "missing":
        return ["Look for two separate entries",
          health ? "In Settings → Health, check USB and serial monitoring. If either is unavailable, open Detected Devices and choose Retry USB Monitoring or Retry Serial Monitoring."
            : "Open Settings → Detected Devices. Connect the device and compare the USB devices and serial ports lists.",
          ...(version.value === "1.5" ? ["If monitoring is unavailable, choose Retry USB Monitoring or Retry Serial Monitoring in Detected Devices."] : []),
          ...(health ? ["Open Health → Test Connection… before connecting an idle spare USB device without storage. Leave drives, hubs and equipment in use connected. Compare Added for USB entries and Serial ports."] : []),
          "If neither list changes, try a known data cable plugged directly into the Mac. Check whether the device appears in System Information → USB.",
          "If only the USB list changes, check that the device supports serial mode. A USB entry alone cannot provide a serial alias."];
      case "alias":
        return ["Follow the rule to the active port",
          health ? "In Settings → Health, check Serial monitoring and Alias rules. Open Rules beside the finding and correct any invalid details."
            : "Open Settings → Detected Devices. Confirm there’s a serial port for this board, then open Rules.",
          "Check that the rule is enabled and its product and serial number match the connected board. Check Log for a matching rule and link.",
          "If the link was updated, copy the alias from the USB menu. Close the old serial session and start a new one with that path."];
      case "folder":
        return ["Restore access to the original folder",
          health ? "Open Settings → Health and look at Saved folder access. Reconnect the original volume if it’s offline."
            : "Check the saved rule’s folder in Rules. If it’s on another drive, reconnect the drive and confirm you can open the folder in Finder.",
          health ? "In Settings → General → Aliases, choose Restore Access… beside the affected path if it’s listed. Select the same saved folder. Your rules and default folder stay in place."
            : "Open Settings → General → Aliases → Choose Folder and select the same folder again. Changing the default alone leaves existing rules in their original locations.",
          "Reconnect the board and check Log for the new link before changing any paths in your tools."];
      case "banners":
        return ["Check both notification switches",
          health ? "In Settings → Health, read Notifications. Open General to turn on banners if you want them."
            : "In Settings → General, turn on notifications if you want banners. Allow them if macOS asks.",
          classic ? "Open System Settings → Notifications → USBAlias and enable Allow Notifications. Choose a visible alert style."
            : "If macOS blocks banners, choose Repair Notification Access in General. Allow notifications for USBAlias in System Settings, then use Check Again in the app.",
          ...(health ? ["Once macOS allows notifications, make sure the switch in General is on and choose Send Test. For quiet delivery, look in Notification Center. To see banners, choose a visible alert style in System Settings → Notifications → USBAlias."] : []),
          classic ? "Reconnect the device. If the event appears in Log but no banner appears, check whether Focus is silencing notifications."
            : "In Alerts, check the device’s Notification setting and the default. Reconnect the device and check whether Focus is silencing banners."];
      case "sound":
        return ["Preview a tone before reconnecting",
          health ? "In Settings → Health, review Connection sounds. Choose General, turn on Sounds and select a built-in tone."
            : "Open Settings → General and turn on Sounds. Choose a built-in tone instead of None.",
          "Choose Test. If the built-in tone is silent, check the Mac’s output device and volume. If only a custom tone fails, choose its file again.",
          classic ? "If Test works, check whether Universal sounds overrides your device type. Reconnect the device to hear the active choice."
            : "If Test works, open Alerts and check the device’s Chime setting and default. Check Universal sounds in General, then reconnect."];
      case "port":
        if (classic) return ["Port arrows start with version 1.5",
          "Version 1.4 has no port maps. Open Settings → Detected Devices and compare the list before and after connecting your device to identify it.",
          "For a connection cue, choose a sound or turn on notifications in General."];
        return ["Map the exact socket",
          "In Settings → Port Pop-ups, enable Show Port Pop-ups and the event you want. Check the device’s Notification setting in Alerts.",
          "Connect the device to that socket, select it and choose Calibrate This Port. Place the arrow and save. Calibration needs a reported USB location.",
          "Reconnect through the same hub and socket to check the result. A different hub port can report a different location."];
    }
  }

  // A blank first option keeps the guide independent of the Store release date.
  function updateGuide() {
    if (!version.value) {
      result.textContent = "Choose your installed version to see the steps for this problem.";
      return;
    }
    const [heading, ...steps] = instructions();
    const title = document.createElement("h3");
    title.textContent = heading;
    const list = document.createElement("ol");
    for (const step of steps) {
      const item = document.createElement("li");
      item.textContent = step;
      list.append(item);
    }
    result.replaceChildren(title, list);
  }

  guide.addEventListener("change", updateGuide);
  updateGuide();
  guide.hidden = false;
})();
