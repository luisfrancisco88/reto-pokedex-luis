import { beforeEach, describe, expect, it } from "vitest";
import {
  dismissToast,
  getHistoryItems,
  getLastVisited,
  isToastPending,
  registerVisit,
} from "./historyStorage";

const pikachu = {
  name: "pikachu",
  image: "https://example.com/pikachu.png",
};

const charmander = {
  name: "charmander",
  image: "https://example.com/charmander.png",
};

describe("historyStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should add a pokemon to history when it is visited the first time", () => {
    registerVisit(pikachu);

    const items = getHistoryItems();

    expect(items).toEqual([{ name: "pikachu", image: pikachu.image, visits: 1 }]);
  });

  it("should increment visits when the same pokemon is visited again", () => {
    registerVisit(pikachu);

    registerVisit(pikachu);

    expect(getHistoryItems()).toEqual([
      { name: "pikachu", image: pikachu.image, visits: 2 },
    ]);
  });

  it("should not duplicate pokemon entries when the same pokemon is visited again", () => {
    registerVisit(pikachu);
    registerVisit(charmander);

    registerVisit(pikachu);

    expect(getHistoryItems()).toHaveLength(2);
    expect(getHistoryItems()[0]).toEqual({
      name: "pikachu",
      image: pikachu.image,
      visits: 2,
    });
  });

  it("should persist history when storage is read again", () => {
    registerVisit(pikachu);

    const items = getHistoryItems();

    expect(items).toEqual([{ name: "pikachu", image: pikachu.image, visits: 1 }]);
  });

  it("should keep toast pending when a pokemon is visited", () => {
    registerVisit(pikachu);

    expect(isToastPending()).toBe(true);
    expect(getLastVisited()).toEqual({
      name: "pikachu",
      image: pikachu.image,
      visits: 1,
    });
  });

  it("should hide toast when the user dismissed it", () => {
    registerVisit(pikachu);

    dismissToast();

    expect(isToastPending()).toBe(false);
    expect(getLastVisited()?.name).toBe("pikachu");
  });

  it("should show toast again when a new visit happens after dismiss", () => {
    registerVisit(pikachu);
    dismissToast();

    registerVisit(charmander);

    expect(isToastPending()).toBe(true);
    expect(getLastVisited()?.name).toBe("charmander");
  });
});
