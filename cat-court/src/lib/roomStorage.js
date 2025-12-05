"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearRoomState = exports.mergeRoomState = exports.saveRoomState = exports.loadRoomState = void 0;
const ROOM_KEY = "catCourtRoomState";
const readJson = () => {
    if (typeof window === "undefined")
        return null;
    const raw = localStorage.getItem(ROOM_KEY);
    if (!raw)
        return null;
    try {
        return JSON.parse(raw);
    }
    catch (_a) {
        return null;
    }
};
const loadRoomState = () => readJson();
exports.loadRoomState = loadRoomState;
const saveRoomState = (state) => {
    if (typeof window === "undefined")
        return;
    if (!state) {
        localStorage.removeItem(ROOM_KEY);
        return;
    }
    localStorage.setItem(ROOM_KEY, JSON.stringify(state));
};
exports.saveRoomState = saveRoomState;
const mergeRoomState = (patch) => {
    if (typeof window === "undefined")
        return null;
    const current = readJson() || {};
    const next = { ...current, ...patch };
    localStorage.setItem(ROOM_KEY, JSON.stringify(next));
    return next;
};
exports.mergeRoomState = mergeRoomState;
const clearRoomState = () => (0, exports.saveRoomState)(null);
exports.clearRoomState = clearRoomState;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm9vbVN0b3JhZ2UuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJyb29tU3RvcmFnZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFTQSxNQUFNLFFBQVEsR0FBRyxtQkFBbUIsQ0FBQztBQUVyQyxNQUFNLFFBQVEsR0FBRyxHQUFHLEVBQUU7SUFDcEIsSUFBSSxPQUFPLE1BQU0sS0FBSyxXQUFXO1FBQUUsT0FBTyxJQUFJLENBQUM7SUFDL0MsTUFBTSxHQUFHLEdBQUcsWUFBWSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsQ0FBQztJQUMzQyxJQUFJLENBQUMsR0FBRztRQUFFLE9BQU8sSUFBSSxDQUFDO0lBQ3RCLElBQUksQ0FBQztRQUNILE9BQU8sSUFBSSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQW9CLENBQUM7SUFDNUMsQ0FBQztJQUFDLFdBQU0sQ0FBQztRQUNQLE9BQU8sSUFBSSxDQUFDO0lBQ2QsQ0FBQztBQUNILENBQUMsQ0FBQztBQUVLLE1BQU0sYUFBYSxHQUFHLEdBQUcsRUFBRSxDQUFDLFFBQVEsRUFBRSxDQUFDO0FBQWpDLFFBQUEsYUFBYSxpQkFBb0I7QUFFdkMsTUFBTSxhQUFhLEdBQUcsQ0FBQyxLQUE4QixFQUFFLEVBQUU7SUFDOUQsSUFBSSxPQUFPLE1BQU0sS0FBSyxXQUFXO1FBQUUsT0FBTztJQUMxQyxJQUFJLENBQUMsS0FBSyxFQUFFLENBQUM7UUFDWCxZQUFZLENBQUMsVUFBVSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ2xDLE9BQU87SUFDVCxDQUFDO0lBQ0QsWUFBWSxDQUFDLE9BQU8sQ0FBQyxRQUFRLEVBQUUsSUFBSSxDQUFDLFNBQVMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDO0FBQ3hELENBQUMsQ0FBQztBQVBXLFFBQUEsYUFBYSxpQkFPeEI7QUFFSyxNQUFNLGNBQWMsR0FBRyxDQUFDLEtBQStCLEVBQUUsRUFBRTtJQUNoRSxJQUFJLE9BQU8sTUFBTSxLQUFLLFdBQVc7UUFBRSxPQUFPLElBQUksQ0FBQztJQUMvQyxNQUFNLE9BQU8sR0FBRyxRQUFRLEVBQUUsSUFBSyxFQUFzQixDQUFDO0lBQ3RELE1BQU0sSUFBSSxHQUFHLEVBQUUsR0FBRyxPQUFPLEVBQUUsR0FBRyxLQUFLLEVBQUUsQ0FBQztJQUN0QyxZQUFZLENBQUMsT0FBTyxDQUFDLFFBQVEsRUFBRSxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7SUFDckQsT0FBTyxJQUFJLENBQUM7QUFDZCxDQUFDLENBQUM7QUFOVyxRQUFBLGNBQWMsa0JBTXpCO0FBRUssTUFBTSxjQUFjLEdBQUcsR0FBRyxFQUFFLENBQUMsSUFBQSxxQkFBYSxFQUFDLElBQUksQ0FBQyxDQUFDO0FBQTNDLFFBQUEsY0FBYyxrQkFBNkIifQ==