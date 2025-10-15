window.PageContent = class {
  #count = 1;

  async bittyInit() {
    this.svgs = [];
    for (let n = 0; n < 10; n += 1) {
      this.svgs.push(await this.api.fetchSVG(`/svgs/${n}.svg`));
    }
  }

  double(_event, el) {
    const output = [];
    let size = 4;
    let tmpCount = this.#count;
    while (tmpCount >= 10) {
      size -= 0.1;
      output.push(this.svgs[tmpCount % 10].cloneNode(true));
      tmpCount = Math.floor(tmpCount / 10);
    }
    output.push(this.svgs[tmpCount].cloneNode(true));
    output.reverse();
    if (size < 1.1) {
      size = 1.1;
    }
    document.documentElement.style.setProperty(
      "--num-size",
      `${size}rem`,
    );
    el.replaceChildren(...output);
    this.#count *= 2;
  }
};
