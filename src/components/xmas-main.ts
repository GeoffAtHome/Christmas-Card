import { LitElement, html, css } from "lit";

// eslint-disable-next-line import/extensions
import { property, customElement } from "lit/decorators.js";

import { store } from "../store";
import { popupImage } from "../actions/app";
import { Pages, XmasCardData } from "./card-type";

import "./popup-image";

@customElement("xmas-main")
export class xmasMain extends LitElement {
  @property({ type: String })
  private _page: Pages = "card";

  @property({ type: Object })
  xmasCardData: XmasCardData;

  static styles = css`
    :host {
      display: grid;
      place-items: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      font-size: calc(10px + 2vmin);
      color: #1a2b42;
      max-width: 960px;
      min-height: calc(100vh - 64px);
      margin: 0 auto;
      text-align: center;
      background-color: var(--hg-mirror-background-color);
    }

    main {
      flex-grow: 1;
    }

    .logo {
      margin-top: 36px;
      animation: app-logo-spin infinite 20s linear;
    }

    @keyframes app-logo-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    .app-footer {
      font-size: calc(12px + 0.5vmin);
      align-items: center;
    }

    .app-footer a {
      margin-left: 5px;
    }
  `;

  render() {
    switch (this._page) {
      case "image":
        store.dispatch(popupImage("", "", 0, 0, ""));
        return html` <xmas-image></xmas-image>`;

      case "large":
        return html`<xmas-large-image></xmas-large-image
          ><popup-image inert role="tooltip"></popup-image>`;

      default:
        break;
    }
    return html`<xmas-card></xmas-card
      ><popup-image inert role="tooltip"></popup-image> `;
  }
}
