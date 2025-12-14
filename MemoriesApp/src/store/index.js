import { createStore } from "vuex";

const store = createStore({
  state() {
    // Load memories from localStorage, or use default values if none exist
    const storedMemories = localStorage.getItem("memories");
    return {
      memories: storedMemories
        ? JSON.parse(storedMemories)
        : [
            {
              id: "m1",
              image:
                "https://img.lovepik.com/png/20231112/supper-clipart-woman-eating-with-a-plate-full-of-food_567292_wh1200.png",
              title: "การกิน",
              description: "การกิน",
            },
            {
              id: "m2",
              image:
                "https://img.lovepik.com/element/40271/5270.png_1200.png",
              title: "การนอน",
              description: "การนอน",
            },
            {
              id: "m3",
              image:
                "https://png.pngtree.com/png-clipart/20240723/original/pngtree-woman-holding-money-and-pointing-finger-illustration-image-clipart-png-image_15620338.png",
              title: "การใช้เงิน",
              description: "การใช้เงิน",
            },
            {
              id: "m4",
              image:
                "https://media.istockphoto.com/id/1421488190/th/%E0%B9%80%E0%B8%A7%E0%B8%84%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C/%E0%B8%A7%E0%B8%B1%E0%B8%AA%E0%B8%94%E0%B8%B8%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%AD%E0%B8%9A%E0%B9%80%E0%B8%A7%E0%B8%81%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%9C%E0%B8%B9%E0%B9%89%E0%B8%AB%E0%B8%8D%E0%B8%B4%E0%B8%87%E0%B9%83%E0%B8%99%E0%B8%8A%E0%B8%B8%E0%B8%94%E0%B8%AA%E0%B8%B9%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%96%E0%B8%B7%E0%B8%AD%E0%B8%A8%E0%B8%B5%E0%B8%A3%E0%B8%A9%E0%B8%B0%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%98%E0%B8%AD%E0%B9%83%E0%B8%99%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B9%8D%E0%B8%B2%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B8%A5%E0%B9%88%E0%B8%A7%E0%B8%87%E0%B9%80%E0%B8%A7%E0%B8%A5%E0%B8%B2.jpg?s=612x612&w=0&k=20&c=fV1TlgKiPaNTomcU17FuLZCLAA_5BySvtiWvXjVPpI4=",
              title: "การทำงาน",
              description: "การทำงาน",
            },
          ],
    }; // Default memories if localStorage is empty
  },
  mutations: {
    addMemory(state, memoryData) {
      const newMemory = {
        id: new Date().toISOString(),
        title: memoryData.title,
        image: memoryData.imageUrl || memoryData.image, // ← รองรับทั้ง 2 แบบ
        description: memoryData.description,
      };

      state.memories.unshift(newMemory);
      localStorage.setItem("memories", JSON.stringify(state.memories));
    },
  },
  actions: {
    addMemory(context, memoryData) {
      context.commit("addMemory", memoryData);
    },
  },
  getters: {
    memories(state) {
      return state.memories;
    },
    memoryById(state) {
      return (memoryId) => {
        return state.memories.find((memory) => memory.id === memoryId);
      };
    },
  },
});

export default store;
