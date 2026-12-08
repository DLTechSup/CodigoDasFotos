(() => {
  // entrega/CodigoDasFotos/src/preact.js
  var e;
  var n;
  var _;
  var t;
  var o;
  var r;
  var u;
  var l = {};
  var i = [];
  var c = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
  function s(e2, n2) {
    for (var _2 in n2) e2[_2] = n2[_2];
    return e2;
  }
  function f(e2) {
    var n2 = e2.parentNode;
    n2 && n2.removeChild(e2);
  }
  function a(n2, _2, t2) {
    var o2, r2, u2, l2 = {};
    for (u2 in _2) "key" == u2 ? o2 = _2[u2] : "ref" == u2 ? r2 = _2[u2] : l2[u2] = _2[u2];
    if (arguments.length > 2 && (l2.children = arguments.length > 3 ? e.call(arguments, 2) : t2), "function" == typeof n2 && null != n2.defaultProps) for (u2 in n2.defaultProps) void 0 === l2[u2] && (l2[u2] = n2.defaultProps[u2]);
    return p(n2, l2, o2, r2, null);
  }
  function p(e2, t2, o2, r2, u2) {
    var l2 = { type: e2, props: t2, key: o2, ref: r2, __k: null, __: null, __b: 0, __e: null, __d: void 0, __c: null, __h: null, constructor: void 0, __v: null == u2 ? ++_ : u2 };
    return null != n.vnode && n.vnode(l2), l2;
  }
  function h(e2) {
    return e2.children;
  }
  function d(e2, n2) {
    this.props = e2, this.context = n2;
  }
  function v(e2, n2) {
    if (null == n2) return e2.__ ? v(e2.__, e2.__.__k.indexOf(e2) + 1) : null;
    for (var _2; n2 < e2.__k.length; n2++) if (null != (_2 = e2.__k[n2]) && null != _2.__e) return _2.__e;
    return "function" == typeof e2.type ? v(e2) : null;
  }
  function y(e2) {
    var n2, _2;
    if (null != (e2 = e2.__) && null != e2.__c) {
      for (e2.__e = e2.__c.base = null, n2 = 0; n2 < e2.__k.length; n2++) if (null != (_2 = e2.__k[n2]) && null != _2.__e) {
        e2.__e = e2.__c.base = _2.__e;
        break;
      }
      return y(e2);
    }
  }
  function m(e2) {
    (!e2.__d && (e2.__d = true) && t.push(e2) && !g.__r++ || r !== n.debounceRendering) && ((r = n.debounceRendering) || o)(g);
  }
  function g() {
    for (var e2; g.__r = t.length; ) e2 = t.sort(function(e3, n2) {
      return e3.__v.__b - n2.__v.__b;
    }), t = [], e2.some(function(e3) {
      var n2, _2, t2, o2, r2, u2;
      e3.__d && (r2 = (o2 = (n2 = e3).__v).__e, (u2 = n2.__P) && (_2 = [], (t2 = s({}, o2)).__v = o2.__v + 1, P(u2, o2, t2, n2.__n, void 0 !== u2.ownerSVGElement, null != o2.__h ? [r2] : null, _2, null == r2 ? v(o2) : r2, o2.__h), D(_2, o2), o2.__e != r2 && y(o2)));
    });
  }
  function k(e2, n2, _2, t2, o2, r2, u2, c2, s2, f2) {
    var a2, d2, y2, m2, g2, k2, x2, H2 = t2 && t2.__k || i, E2 = H2.length;
    for (_2.__k = [], a2 = 0; a2 < n2.length; a2++) if (null != (m2 = _2.__k[a2] = null == (m2 = n2[a2]) || "boolean" == typeof m2 ? null : "string" == typeof m2 || "number" == typeof m2 || "bigint" == typeof m2 ? p(null, m2, null, null, m2) : Array.isArray(m2) ? p(h, { children: m2 }, null, null, null) : m2.__b > 0 ? p(m2.type, m2.props, m2.key, null, m2.__v) : m2)) {
      if (m2.__ = _2, m2.__b = _2.__b + 1, null === (y2 = H2[a2]) || y2 && m2.key == y2.key && m2.type === y2.type) H2[a2] = void 0;
      else for (d2 = 0; d2 < E2; d2++) {
        if ((y2 = H2[d2]) && m2.key == y2.key && m2.type === y2.type) {
          H2[d2] = void 0;
          break;
        }
        y2 = null;
      }
      P(e2, m2, y2 = y2 || l, o2, r2, u2, c2, s2, f2), g2 = m2.__e, (d2 = m2.ref) && y2.ref != d2 && (x2 || (x2 = []), y2.ref && x2.push(y2.ref, null, m2), x2.push(d2, m2.__c || g2, m2)), null != g2 ? (null == k2 && (k2 = g2), "function" == typeof m2.type && null != m2.__k && m2.__k === y2.__k ? m2.__d = s2 = b(m2, s2, e2) : s2 = C(e2, m2, y2, H2, g2, s2), f2 || "option" !== _2.type ? "function" == typeof _2.type && (_2.__d = s2) : e2.value = "") : s2 && y2.__e == s2 && s2.parentNode != e2 && (s2 = v(y2));
    }
    for (_2.__e = k2, a2 = E2; a2--; ) null != H2[a2] && ("function" == typeof _2.type && null != H2[a2].__e && H2[a2].__e == _2.__d && (_2.__d = v(t2, a2 + 1)), U(H2[a2], H2[a2]));
    if (x2) for (a2 = 0; a2 < x2.length; a2++) T(x2[a2], x2[++a2], x2[++a2]);
  }
  function b(e2, n2, _2) {
    var t2, o2;
    for (t2 = 0; t2 < e2.__k.length; t2++) (o2 = e2.__k[t2]) && (o2.__ = e2, n2 = "function" == typeof o2.type ? b(o2, n2, _2) : C(_2, o2, o2, e2.__k, o2.__e, n2));
    return n2;
  }
  function C(e2, n2, _2, t2, o2, r2) {
    var u2, l2, i2;
    if (void 0 !== n2.__d) u2 = n2.__d, n2.__d = void 0;
    else if (null == _2 || o2 != r2 || null == o2.parentNode) e: if (null == r2 || r2.parentNode !== e2) e2.appendChild(o2), u2 = null;
    else {
      for (l2 = r2, i2 = 0; (l2 = l2.nextSibling) && i2 < t2.length; i2 += 2) if (l2 == o2) break e;
      e2.insertBefore(o2, r2), u2 = r2;
    }
    return void 0 !== u2 ? u2 : o2.nextSibling;
  }
  function x(e2, n2, _2) {
    "-" === n2[0] ? e2.setProperty(n2, _2) : e2[n2] = null == _2 ? "" : "number" != typeof _2 || c.test(n2) ? _2 : _2 + "px";
  }
  function H(e2, n2, _2, t2, o2) {
    var r2;
    e: if ("style" === n2) if ("string" == typeof _2) e2.style.cssText = _2;
    else {
      if ("string" == typeof t2 && (e2.style.cssText = t2 = ""), t2) for (n2 in t2) _2 && n2 in _2 || x(e2.style, n2, "");
      if (_2) for (n2 in _2) t2 && _2[n2] === t2[n2] || x(e2.style, n2, _2[n2]);
    }
    else if ("o" === n2[0] && "n" === n2[1]) r2 = n2 !== (n2 = n2.replace(/Capture$/, "")), n2 = n2.toLowerCase() in e2 ? n2.toLowerCase().slice(2) : n2.slice(2), e2.l || (e2.l = {}), e2.l[n2 + r2] = _2, _2 ? t2 || e2.addEventListener(n2, r2 ? S : E, r2) : e2.removeEventListener(n2, r2 ? S : E, r2);
    else if ("dangerouslySetInnerHTML" !== n2) {
      if (o2) n2 = n2.replace(/xlink[H:h]/, "h").replace(/sName$/, "s");
      else if ("href" !== n2 && "list" !== n2 && "form" !== n2 && "tabIndex" !== n2 && "download" !== n2 && n2 in e2) try {
        e2[n2] = null == _2 ? "" : _2;
        break e;
      } catch (e3) {
      }
      "function" == typeof _2 || (null != _2 && (false !== _2 || "a" === n2[0] && "r" === n2[1]) ? e2.setAttribute(n2, _2) : e2.removeAttribute(n2));
    }
  }
  function E(e2) {
    this.l[e2.type + false](n.event ? n.event(e2) : e2);
  }
  function S(e2) {
    this.l[e2.type + true](n.event ? n.event(e2) : e2);
  }
  function P(e2, _2, t2, o2, r2, u2, l2, i2, c2) {
    var f2, a2, p2, v2, y2, m2, g2, b2, C2, x2, H2, E2 = _2.type;
    if (void 0 !== _2.constructor) return null;
    null != t2.__h && (c2 = t2.__h, i2 = _2.__e = t2.__e, _2.__h = null, u2 = [i2]), (f2 = n.__b) && f2(_2);
    try {
      e: if ("function" == typeof E2) {
        if (b2 = _2.props, C2 = (f2 = E2.contextType) && o2[f2.__c], x2 = f2 ? C2 ? C2.props.value : f2.__ : o2, t2.__c ? g2 = (a2 = _2.__c = t2.__c).__ = a2.__E : ("prototype" in E2 && E2.prototype.render ? _2.__c = a2 = new E2(b2, x2) : (_2.__c = a2 = new d(b2, x2), a2.constructor = E2, a2.render = A), C2 && C2.sub(a2), a2.props = b2, a2.state || (a2.state = {}), a2.context = x2, a2.__n = o2, p2 = a2.__d = true, a2.__h = []), null == a2.__s && (a2.__s = a2.state), null != E2.getDerivedStateFromProps && (a2.__s == a2.state && (a2.__s = s({}, a2.__s)), s(a2.__s, E2.getDerivedStateFromProps(b2, a2.__s))), v2 = a2.props, y2 = a2.state, p2) null == E2.getDerivedStateFromProps && null != a2.componentWillMount && a2.componentWillMount(), null != a2.componentDidMount && a2.__h.push(a2.componentDidMount);
        else {
          if (null == E2.getDerivedStateFromProps && b2 !== v2 && null != a2.componentWillReceiveProps && a2.componentWillReceiveProps(b2, x2), !a2.__e && null != a2.shouldComponentUpdate && false === a2.shouldComponentUpdate(b2, a2.__s, x2) || _2.__v === t2.__v) {
            a2.props = b2, a2.state = a2.__s, _2.__v !== t2.__v && (a2.__d = false), a2.__v = _2, _2.__e = t2.__e, _2.__k = t2.__k, _2.__k.forEach(function(e3) {
              e3 && (e3.__ = _2);
            }), a2.__h.length && l2.push(a2);
            break e;
          }
          null != a2.componentWillUpdate && a2.componentWillUpdate(b2, a2.__s, x2), null != a2.componentDidUpdate && a2.__h.push(function() {
            a2.componentDidUpdate(v2, y2, m2);
          });
        }
        a2.context = x2, a2.props = b2, a2.state = a2.__s, (f2 = n.__r) && f2(_2), a2.__d = false, a2.__v = _2, a2.__P = e2, f2 = a2.render(a2.props, a2.state, a2.context), a2.state = a2.__s, null != a2.getChildContext && (o2 = s(s({}, o2), a2.getChildContext())), p2 || null == a2.getSnapshotBeforeUpdate || (m2 = a2.getSnapshotBeforeUpdate(v2, y2)), H2 = null != f2 && f2.type === h && null == f2.key ? f2.props.children : f2, k(e2, Array.isArray(H2) ? H2 : [H2], _2, t2, o2, r2, u2, l2, i2, c2), a2.base = _2.__e, _2.__h = null, a2.__h.length && l2.push(a2), g2 && (a2.__E = a2.__ = null), a2.__e = false;
      } else null == u2 && _2.__v === t2.__v ? (_2.__k = t2.__k, _2.__e = t2.__e) : _2.__e = w(t2.__e, _2, t2, o2, r2, u2, l2, c2);
      (f2 = n.diffed) && f2(_2);
    } catch (e3) {
      _2.__v = null, (c2 || null != u2) && (_2.__e = i2, _2.__h = !!c2, u2[u2.indexOf(i2)] = null), n.__e(e3, _2, t2);
    }
  }
  function D(e2, _2) {
    n.__c && n.__c(_2, e2), e2.some(function(_3) {
      try {
        e2 = _3.__h, _3.__h = [], e2.some(function(e3) {
          e3.call(_3);
        });
      } catch (e3) {
        n.__e(e3, _3.__v);
      }
    });
  }
  function w(n2, _2, t2, o2, r2, u2, i2, c2) {
    var s2, a2, p2, h2 = t2.props, d2 = _2.props, y2 = _2.type, m2 = 0;
    if ("svg" === y2 && (r2 = true), null != u2) {
      for (; m2 < u2.length; m2++) if ((s2 = u2[m2]) && (s2 === n2 || (y2 ? s2.localName == y2 : 3 == s2.nodeType))) {
        n2 = s2, u2[m2] = null;
        break;
      }
    }
    if (null == n2) {
      if (null === y2) return document.createTextNode(d2);
      n2 = r2 ? document.createElementNS("http://www.w3.org/2000/svg", y2) : document.createElement(y2, d2.is && d2), u2 = null, c2 = false;
    }
    if (null === y2) h2 === d2 || c2 && n2.data === d2 || (n2.data = d2);
    else {
      if (u2 = u2 && e.call(n2.childNodes), a2 = (h2 = t2.props || l).dangerouslySetInnerHTML, p2 = d2.dangerouslySetInnerHTML, !c2) {
        if (null != u2) for (h2 = {}, m2 = 0; m2 < n2.attributes.length; m2++) h2[n2.attributes[m2].name] = n2.attributes[m2].value;
        (p2 || a2) && (p2 && (a2 && p2.__html == a2.__html || p2.__html === n2.innerHTML) || (n2.innerHTML = p2 && p2.__html || ""));
      }
      if ((function(e2, n3, _3, t3, o3) {
        var r3;
        for (r3 in _3) "children" === r3 || "key" === r3 || r3 in n3 || H(e2, r3, null, _3[r3], t3);
        for (r3 in n3) o3 && "function" != typeof n3[r3] || "children" === r3 || "key" === r3 || "value" === r3 || "checked" === r3 || _3[r3] === n3[r3] || H(e2, r3, n3[r3], _3[r3], t3);
      })(n2, d2, h2, r2, c2), p2) _2.__k = [];
      else if (m2 = _2.props.children, k(n2, Array.isArray(m2) ? m2 : [m2], _2, t2, o2, r2 && "foreignObject" !== y2, u2, i2, u2 ? u2[0] : t2.__k && v(t2, 0), c2), null != u2) for (m2 = u2.length; m2--; ) null != u2[m2] && f(u2[m2]);
      c2 || ("value" in d2 && void 0 !== (m2 = d2.value) && (m2 !== n2.value || "progress" === y2 && !m2) && H(n2, "value", m2, h2.value, false), "checked" in d2 && void 0 !== (m2 = d2.checked) && m2 !== n2.checked && H(n2, "checked", m2, h2.checked, false));
    }
    return n2;
  }
  function T(e2, _2, t2) {
    try {
      "function" == typeof e2 ? e2(_2) : e2.current = _2;
    } catch (e3) {
      n.__e(e3, t2);
    }
  }
  function U(e2, _2, t2) {
    var o2, r2;
    if (n.unmount && n.unmount(e2), (o2 = e2.ref) && (o2.current && o2.current !== e2.__e || T(o2, null, _2)), null != (o2 = e2.__c)) {
      if (o2.componentWillUnmount) try {
        o2.componentWillUnmount();
      } catch (e3) {
        n.__e(e3, _2);
      }
      o2.base = o2.__P = null;
    }
    if (o2 = e2.__k) for (r2 = 0; r2 < o2.length; r2++) o2[r2] && U(o2[r2], _2, "function" != typeof e2.type);
    t2 || null == e2.__e || f(e2.__e), e2.__e = e2.__d = void 0;
  }
  function A(e2, n2, _2) {
    return this.constructor(e2, _2);
  }
  function M(_2, t2, o2) {
    var r2, u2, i2;
    n.__ && n.__(_2, t2), u2 = (r2 = "function" == typeof o2) ? null : o2 && o2.__k || t2.__k, i2 = [], P(t2, _2 = (!r2 && o2 || t2).__k = a(h, null, [_2]), u2 || l, l, void 0 !== t2.ownerSVGElement, !r2 && o2 ? [o2] : u2 ? null : t2.firstChild ? e.call(t2.childNodes) : null, i2, !r2 && o2 ? o2 : u2 ? u2.__e : t2.firstChild, r2), D(i2, _2);
  }
  e = i.slice, n = { __e: function(e2, n2) {
    for (var _2, t2, o2; n2 = n2.__; ) if ((_2 = n2.__c) && !_2.__) try {
      if ((t2 = _2.constructor) && null != t2.getDerivedStateFromError && (_2.setState(t2.getDerivedStateFromError(e2)), o2 = _2.__d), null != _2.componentDidCatch && (_2.componentDidCatch(e2), o2 = _2.__d), o2) return _2.__E = _2;
    } catch (n3) {
      e2 = n3;
    }
    throw e2;
  } }, _ = 0, d.prototype.setState = function(e2, n2) {
    var _2;
    _2 = null != this.__s && this.__s !== this.state ? this.__s : this.__s = s({}, this.state), "function" == typeof e2 && (e2 = e2(s({}, _2), this.props)), e2 && s(_2, e2), null != e2 && this.__v && (n2 && this.__h.push(n2), m(this));
  }, d.prototype.forceUpdate = function(e2) {
    this.__v && (this.__e = true, e2 && this.__h.push(e2), m(this));
  }, d.prototype.render = h, t = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, g.__r = 0, u = 0;
  var L;
  var N;
  var W;
  var R = 0;
  var I = [];
  var O = n.__b;
  var V = n.__r;
  var q = n.diffed;
  var B = n.__c;
  var $ = n.unmount;
  function j(e2, _2) {
    n.__h && n.__h(N, e2, R || _2), R = 0;
    var t2 = N.__H || (N.__H = { __: [], __h: [] });
    return e2 >= t2.__.length && t2.__.push({}), t2.__[e2];
  }
  function G(e2) {
    return R = 1, z(ie, e2);
  }
  function z(e2, n2, _2) {
    var t2 = j(L++, 2);
    return t2.t = e2, t2.__c || (t2.__ = [_2 ? _2(n2) : ie(void 0, n2), function(e3) {
      var n3 = t2.t(t2.__[0], e3);
      t2.__[0] !== n3 && (t2.__ = [n3, t2.__[1]], t2.__c.setState({}));
    }], t2.__c = N), t2.__;
  }
  function J(e2, _2) {
    var t2 = j(L++, 3);
    !n.__s && le(t2.__H, _2) && (t2.__ = e2, t2.__H = _2, N.__H.__h.push(t2));
  }
  function Q(e2) {
    return R = 5, Y(function() {
      return { current: e2 };
    }, []);
  }
  function Y(e2, n2) {
    var _2 = j(L++, 7);
    return le(_2.__H, n2) && (_2.__ = e2(), _2.__H = n2, _2.__h = e2), _2.__;
  }
  function te() {
    I.forEach(function(e2) {
      if (e2.__P) try {
        e2.__H.__h.forEach(re), e2.__H.__h.forEach(ue), e2.__H.__h = [];
      } catch (_2) {
        e2.__H.__h = [], n.__e(_2, e2.__v);
      }
    }), I = [];
  }
  n.__b = function(e2) {
    N = null, O && O(e2);
  }, n.__r = function(e2) {
    V && V(e2), L = 0;
    var n2 = (N = e2.__c).__H;
    n2 && (n2.__h.forEach(re), n2.__h.forEach(ue), n2.__h = []);
  }, n.diffed = function(e2) {
    q && q(e2);
    var _2 = e2.__c;
    _2 && _2.__H && _2.__H.__h.length && (1 !== I.push(_2) && W === n.requestAnimationFrame || ((W = n.requestAnimationFrame) || function(e3) {
      var n2, _3 = function() {
        clearTimeout(t2), oe && cancelAnimationFrame(n2), setTimeout(e3);
      }, t2 = setTimeout(_3, 100);
      oe && (n2 = requestAnimationFrame(_3));
    })(te)), N = void 0;
  }, n.__c = function(e2, _2) {
    _2.some(function(e3) {
      try {
        e3.__h.forEach(re), e3.__h = e3.__h.filter(function(e4) {
          return !e4.__ || ue(e4);
        });
      } catch (t2) {
        _2.some(function(e4) {
          e4.__h && (e4.__h = []);
        }), _2 = [], n.__e(t2, e3.__v);
      }
    }), B && B(e2, _2);
  }, n.unmount = function(e2) {
    $ && $(e2);
    var _2 = e2.__c;
    if (_2 && _2.__H) try {
      _2.__H.__.forEach(re);
    } catch (e3) {
      n.__e(e3, _2.__v);
    }
  };
  var oe = "function" == typeof requestAnimationFrame;
  function re(e2) {
    var n2 = N;
    "function" == typeof e2.__c && e2.__c(), N = n2;
  }
  function ue(e2) {
    var n2 = N;
    e2.__c = e2.__(), N = n2;
  }
  function le(e2, n2) {
    return !e2 || e2.length !== n2.length || n2.some(function(n3, _2) {
      return n3 !== e2[_2];
    });
  }
  function ie(e2, n2) {
    return "function" == typeof n2 ? n2(e2) : n2;
  }
  var ce = function(e2, n2, _2, t2) {
    var o2;
    n2[0] = 0;
    for (var r2 = 1; r2 < n2.length; r2++) {
      var u2 = n2[r2++], l2 = n2[r2] ? (n2[0] |= u2 ? 1 : 2, _2[n2[r2++]]) : n2[++r2];
      3 === u2 ? t2[0] = l2 : 4 === u2 ? t2[1] = Object.assign(t2[1] || {}, l2) : 5 === u2 ? (t2[1] = t2[1] || {})[n2[++r2]] = l2 : 6 === u2 ? t2[1][n2[++r2]] += l2 + "" : u2 ? (o2 = e2.apply(l2, ce(e2, l2, _2, ["", null])), t2.push(o2), l2[0] ? n2[0] |= 2 : (n2[r2 - 2] = 0, n2[r2] = o2)) : t2.push(l2);
    }
    return t2;
  };
  var se = /* @__PURE__ */ new Map();
  var fe = function(e2) {
    var n2 = se.get(this);
    return n2 || (n2 = /* @__PURE__ */ new Map(), se.set(this, n2)), (n2 = ce(this, n2.get(e2) || (n2.set(e2, n2 = (function(e3) {
      for (var n3, _2, t2 = 1, o2 = "", r2 = "", u2 = [0], l2 = function(e4) {
        1 === t2 && (e4 || (o2 = o2.replace(/^\s*\n\s*|\s*\n\s*$/g, ""))) ? u2.push(0, e4, o2) : 3 === t2 && (e4 || o2) ? (u2.push(3, e4, o2), t2 = 2) : 2 === t2 && "..." === o2 && e4 ? u2.push(4, e4, 0) : 2 === t2 && o2 && !e4 ? u2.push(5, 0, true, o2) : t2 >= 5 && ((o2 || !e4 && 5 === t2) && (u2.push(t2, 0, o2, _2), t2 = 6), e4 && (u2.push(t2, e4, 0, _2), t2 = 6)), o2 = "";
      }, i2 = 0; i2 < e3.length; i2++) {
        i2 && (1 === t2 && l2(), l2(i2));
        for (var c2 = 0; c2 < e3[i2].length; c2++) n3 = e3[i2][c2], 1 === t2 ? "<" === n3 ? (l2(), u2 = [u2], t2 = 3) : o2 += n3 : 4 === t2 ? "--" === o2 && ">" === n3 ? (t2 = 1, o2 = "") : o2 = n3 + o2[0] : r2 ? n3 === r2 ? r2 = "" : o2 += n3 : '"' === n3 || "'" === n3 ? r2 = n3 : ">" === n3 ? (l2(), t2 = 1) : t2 && ("=" === n3 ? (t2 = 5, _2 = o2, o2 = "") : "/" === n3 && (t2 < 5 || ">" === e3[i2][c2 + 1]) ? (l2(), 3 === t2 && (u2 = u2[0]), t2 = u2, (u2 = u2[0]).push(2, 0, t2), t2 = 0) : " " === n3 || "	" === n3 || "\n" === n3 || "\r" === n3 ? (l2(), t2 = 2) : o2 += n3), 3 === t2 && "!--" === o2 && (t2 = 4, u2 = u2[0]);
      }
      return l2(), u2;
    })(e2)), n2), arguments, [])).length > 1 ? n2 : n2[0];
  }.bind(a);

  // entrega/CodigoDasFotos/src/lib.js
  var JA_TENHO = "J\xE1 tenho as fotos";
  var MOTIVOS = ["Falta o escrit\xF3rio mandar as fotos", "N\xE3o tenho fotos", "Somente foto de capa", "Foto de baixa qualidade", JA_TENHO];
  var rotuloMotivo = (m2) => m2 === "Falta o escrit\xF3rio mandar as fotos" ? "Faltam as fotos oficiais" : m2 === "Somente foto de capa" ? "S\xF3 tenho uma foto" : m2;
  var uid = () => Math.random().toString(36).slice(2, 10);
  var cx = (...a2) => a2.filter(Boolean).join(" ");
  var semMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hojeTxt = () => (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" });
  var dia = (t2) => t2 ? new Date(t2).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" }) : "";
  var hora = (t2) => t2 ? new Date(t2).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "";
  var ehHoje = (t2) => !!t2 && new Date(t2).toDateString() === (/* @__PURE__ */ new Date()).toDateString();
  var diaLongo = (t2) => {
    const d2 = new Date(t2), h2 = /* @__PURE__ */ new Date(), o2 = new Date(Date.now() - 864e5);
    if (d2.toDateString() === h2.toDateString()) return "Hoje";
    if (d2.toDateString() === o2.toDateString()) return "Ontem";
    return d2.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  };
  var faltaFoto = (i2) => !!i2.motivoFoto && i2.motivoFoto !== JA_TENHO;
  var chegouEm = (i2) => i2.enviadoEm || i2.cadastradoEm || i2.criado || 0;
  var atrasada = (i2) => i2.status === "pendente" && !faltaFoto(i2) && !ehHoje(chegouEm(i2));
  var temCod = (i2) => !!(i2.codigo || i2.codigo2);
  var codTxt = (i2) => [i2.codigo, i2.codigo2 && `brilhante ${i2.codigo2}`].filter(Boolean).join(" \xB7 ");
  var pendencia = (i2) => atrasada(i2) || faltaFoto(i2) && !temCod(i2) && ["rascunho", "pendente", "naosei"].includes(i2.status);
  var tipoPend = (i2) => i2.status === "feito" ? "" : faltaFoto(i2) ? temCod(i2) ? "f" : "fc" : atrasada(i2) ? "c" : "";
  var faltaCor = (i2) => !!(i2.faltaCor || "").trim();
  var valorTxt = (i2) => (i2.valores || []).filter(Boolean).map((v2) => /R\$/.test(v2) ? v2 : "R$ " + v2).join(" \xB7 ");
  var norm = (s2) => (s2 || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  var bate = (i2, q2) => !q2 || norm([i2.marca, i2.ref, i2.codigo, i2.codigo2, i2.nota, i2.obs].join(" ")).includes(norm(q2));
  var porMarca = (lista) => {
    const m2 = /* @__PURE__ */ new Map();
    for (const i2 of lista) {
      const k2 = (i2.marca || "\u2014").toUpperCase();
      if (!m2.has(k2)) m2.set(k2, []);
      m2.get(k2).push(i2);
    }
    return [...m2.entries()].sort((a2, b2) => a2[0].localeCompare(b2[0])).map(([marca, itens]) => ({ marca, itens }));
  };
  async function copiar(txt) {
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      const t2 = document.createElement("textarea");
      t2.value = txt;
      document.body.append(t2);
      t2.select();
      document.execCommand("copy");
      t2.remove();
    }
  }
  function baixar(nome, conteudo, tipo = "text/plain") {
    const a2 = document.createElement("a");
    a2.href = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    a2.download = nome;
    a2.click();
    setTimeout(() => URL.revokeObjectURL(a2.href), 4e3);
  }
  function lerLista(txt) {
    let data = hojeTxt(), marca = "";
    const out = [];
    for (const bruta of (txt || "").split(/\r?\n/)) {
      const l2 = bruta.trim();
      if (!l2) continue;
      const d2 = l2.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
      if (/fotos?\s+(iniciadas|adicionadas)/i.test(l2) && d2) {
        data = `${d2[1].padStart(2, "0")}/${d2[2].padStart(2, "0")}/${d2[3].slice(-2)}`;
        continue;
      }
      const r2 = l2.match(/^([A-Za-z0-9][\w./-]*\d[\w./-]*)\s*(?:[—–-]\s*(.*))?$/);
      if (r2) {
        const o2 = (r2[2] || "").match(/observa[cç][aã]o:\s*(.+)$/i);
        out.push({ marca: marca || "\u2014", ref: r2[1], nota: o2 ? o2[1].trim() : "", data });
      } else marca = l2.replace(/[:：]\s*$/, "").toUpperCase();
    }
    return out;
  }
  var P2 = {
    caixa: "M3 7.5 10 4l7 3.5v7L10 18l-7-3.5v-7Zm0 0L10 11l7-3.5M10 11v7",
    foto: "M3 6.5A1.5 1.5 0 0 1 4.5 5h11A1.5 1.5 0 0 1 17 6.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 14.5v-8Zm0 6 3.5-3 3 2.5 2.5-2 5 4M13 8.2h.01",
    relogio: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm0-11v4l2.5 2",
    check: "m4.5 10.5 3.5 3.5 7.5-8",
    etiqueta: "M3 4h6.2L17 11.8 11.8 17 4 9.2V4Zm3.6 3.6h.01",
    mais: "M10 4v12M4 10h12",
    busca: "M9 15A6 6 0 1 0 9 3a6 6 0 0 0 0 12Zm4.5-1.5L17 17",
    sino: "M5.5 14V9a4.5 4.5 0 0 1 9 0v5l1.5 1.5h-12L5.5 14Zm3 3.2a1.6 1.6 0 0 0 3 0",
    copiar: "M7 7V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5v7a1.5 1.5 0 0 1-1.5 1.5H13M4.5 7h7A1.5 1.5 0 0 1 13 8.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 15.5v-7A1.5 1.5 0 0 1 4.5 7Z",
    lapis: "m4 16 .8-3.6L13.5 3.7a1.4 1.4 0 0 1 2 0l.8.8a1.4 1.4 0 0 1 0 2L7.6 15.2 4 16Z",
    lixo: "M4 6h12M8 6V4h4v2m-6.5 0 .7 10h7.6l.7-10M8.5 9v4.5m3-4.5v4.5",
    lupa: "M9 15A6 6 0 1 0 9 3a6 6 0 0 0 0 12Zm4.5-1.5L17 17M9 6.5v5M6.5 9h5",
    x: "m5 5 10 10M15 5 5 15",
    seta: "M4 10h12m-4.5-4.5L16 10l-4.5 4.5",
    voltar: "M16 10H4m4.5-4.5L4 10l4.5 4.5",
    baixo: "m5 8 5 5 5-5",
    engrenagem: "M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm6.2-1.2 1.3 1-1.5 2.6-1.6-.6a6 6 0 0 1-1.6.9L12.5 17h-3l-.3-1.8a6 6 0 0 1-1.6-.9l-1.6.6L4.5 12.3l1.3-1a6 6 0 0 1 0-1.9l-1.3-1L6 5.8l1.6.6a6 6 0 0 1 1.6-.9L9.5 3.7h3l.3 1.8a6 6 0 0 1 1.6.9l1.6-.6 1.5 2.6-1.3 1a6 6 0 0 1 0 1.9Z",
    sair: "M8 4H5.5A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8m4.5-9.5L16 10l-3.5 3.5M16 10H8",
    imprimir: "M6 7V3.5h8V7M6 14H4.5A1.5 1.5 0 0 1 3 12.5v-4A1.5 1.5 0 0 1 4.5 7h11A1.5 1.5 0 0 1 17 8.5v4a1.5 1.5 0 0 1-1.5 1.5H14m-8-2.5h8v5H6v-5Z",
    baixar: "M10 3.5v9m-3.5-3.5L10 12.5 13.5 9M4 15.5h12",
    cores: "M10 3c2.8 3.2 4.8 5.6 4.8 8a4.8 4.8 0 0 1-9.6 0c0-2.4 2-4.8 4.8-8Zm-2.2 8.4a2.3 2.3 0 0 0 1.6 2.1",
    lista: "M7 5.5h10M7 10h10M7 14.5h10M3.5 5.5h.01M3.5 10h.01M3.5 14.5h.01",
    grade: "M3.5 3.5h5.5v5.5H3.5V3.5Zm7.5 0h5.5v5.5H11V3.5ZM3.5 11h5.5v5.5H3.5V11Zm7.5 0h5.5v5.5H11V11Z",
    sol: "M10 13.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM10 2.5v1.8m0 11.4v1.8M2.5 10h1.8m11.4 0h1.8M4.7 4.7 6 6m8 8 1.3 1.3m0-10.6L14 6m-8 8-1.3 1.3",
    lua: "M16.5 11.8A7 7 0 0 1 8.2 3.5a7 7 0 1 0 8.3 8.3Z",
    loja: "M3.5 8.5 5 4h10l1.5 4.5M3.5 8.5v8h13v-8M3.5 8.5a2.2 2.2 0 0 0 4.3 0 2.2 2.2 0 0 0 4.4 0 2.2 2.2 0 0 0 4.3 0M8 16.5v-4h4v4",
    mesa: "M3 6.5h14v6.5H3V6.5Zm2 6.5v3.5m10-3.5v3.5M7 9.8h6",
    enviar: "m3.5 10 13-6-4.5 13-2.8-5.2L3.5 10Zm5.7 1.8L16.5 4",
    duvida: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm-2-8.6a2.1 2.1 0 1 1 3 1.9c-.7.4-1 .8-1 1.5m0 2.2h.01",
    desfazer: "M7.5 4 4 7.5 7.5 11M4 7.5h7.5a4.5 4.5 0 0 1 0 9H8",
    alerta: "M10 3.5 17.5 16h-15L10 3.5Zm0 5v3.5m0 2.2h.01",
    som: "M4 8v4h2.5L10 15V5L6.5 8H4Zm9-.5a3.5 3.5 0 0 1 0 5m1.8-7a6.5 6.5 0 0 1 0 9",
    wifi: "M3 8.5a10 10 0 0 1 14 0M5.5 11.2a6.4 6.4 0 0 1 9 0M8 13.8a2.9 2.9 0 0 1 4 0M10 16.2h.01",
    usuario: "M10 10a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 10 10Zm-6 6.5c.6-2.7 3-4.2 6-4.2s5.4 1.5 6 4.2",
    historico: "M4 10a6 6 0 1 1 1.8 4.3M4 15v-3h3m3-5v3.2l2 1.3",
    teclado: "M3 6.5A1.5 1.5 0 0 1 4.5 5h11A1.5 1.5 0 0 1 17 6.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 13.5v-7Zm3 2h.01M9 8.5h.01m2.99 0h.01M14.5 8.5h.01M6 12h8"
  };
  var Ico = ({ n: n2, s: s2 = 18, w: w2 = 1.6 }) => fe`<svg class="ico" width=${s2} height=${s2} viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width=${w2} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${P2[n2] || P2.caixa}/></svg>`;
  function Rola({ v: v2 }) {
    const txt = String(v2);
    return fe`<span class="rola" role="img" aria-label=${txt}>${txt.split("").map((c2, k2) => /\d/.test(c2) ? fe`<span class="rola-col" key=${txt.length - k2}><span class="rola-fita" style=${`transform:translateY(-${+c2 * 10}%)`}>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d2) => fe`<span>${d2}</span>`)}</span></span>` : fe`<span key=${"s" + k2}>${c2}</span>`)}</span>`;
  }
  var Letras = ({ t: t2, atraso = 0, passo = 28 }) => fe`<span class="letras" aria-label=${t2}>${t2.split(" ").map((pal, pi, arr) => {
    const antes = arr.slice(0, pi).join(" ").length + (pi ? 1 : 0);
    return fe`<span class="letras-pal" aria-hidden="true">${pal.split("").map((c2, k2) => fe`<span style=${`animation-delay:${atraso + (antes + k2) * passo}ms`}>${c2}</span>`)}</span>${pi < arr.length - 1 ? " " : ""}`;
  })}</span>`;
  function useInclina(forca = 7) {
    const ref = Q(null);
    J(() => {
      const el = ref.current;
      if (!el || semMovimento() || matchMedia("(hover: none)").matches) return;
      let raf = 0;
      const mover = (e2) => {
        const r2 = el.getBoundingClientRect();
        const x2 = (e2.clientX - r2.left) / r2.width - 0.5, y2 = (e2.clientY - r2.top) / r2.height - 0.5;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.setProperty("--rx", (-y2 * forca).toFixed(2) + "deg");
          el.style.setProperty("--ry", (x2 * forca).toFixed(2) + "deg");
          el.style.setProperty("--bx", ((x2 + 0.5) * 100).toFixed(1) + "%");
          el.style.setProperty("--by", ((y2 + 0.5) * 100).toFixed(1) + "%");
        });
      };
      const sair = () => {
        cancelAnimationFrame(raf);
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      };
      el.addEventListener("pointermove", mover);
      el.addEventListener("pointerleave", sair);
      return () => {
        el.removeEventListener("pointermove", mover);
        el.removeEventListener("pointerleave", sair);
      };
    }, [ref.current]);
    return ref;
  }
  function ligarEfeitos() {
    if (semMovimento()) return;
    let ima = null;
    document.addEventListener("pointermove", (e2) => {
      const b2 = e2.target.closest?.("[data-ima]");
      if (ima && ima !== b2) {
        ima.style.transform = "";
        ima = null;
      }
      if (b2 && !b2.disabled) {
        const r2 = b2.getBoundingClientRect();
        b2.style.transform = `translate(${((e2.clientX - r2.left - r2.width / 2) * 0.22).toFixed(1)}px,${((e2.clientY - r2.top - r2.height / 2) * 0.3).toFixed(1)}px)`;
        ima = b2;
      }
      const g2 = e2.target.closest?.("[data-brilho]");
      if (g2) {
        const r2 = g2.getBoundingClientRect();
        g2.style.setProperty("--mx", e2.clientX - r2.left + "px");
        g2.style.setProperty("--my", e2.clientY - r2.top + "px");
      }
    }, { passive: true });
    document.addEventListener("pointerdown", (e2) => {
      const b2 = e2.target.closest?.(".bt, .aba, .porta");
      if (!b2 || b2.disabled) return;
      const r2 = b2.getBoundingClientRect(), o2 = document.createElement("span");
      o2.className = "onda";
      o2.style.left = e2.clientX - r2.left + "px";
      o2.style.top = e2.clientY - r2.top + "px";
      b2.append(o2);
      setTimeout(() => o2.remove(), 650);
    }, { passive: true });
  }
  var emQuadro = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  })();
  var podeTransicao = () => !!document.startViewTransition && !emQuadro && !semMovimento();
  function transicao(fn) {
    return fn();
    if (!podeTransicao()) return fn();
    const t2 = document.startViewTransition(() => {
      fn();
      return new Promise((r2) => setTimeout(r2, 30));
    });
    for (const p2 of [t2.ready, t2.finished, t2.updateCallbackDone]) p2 && p2.catch(() => {
    });
  }
  function festa() {
    if (semMovimento()) return;
    const c2 = document.createElement("canvas");
    c2.className = "festa";
    c2.width = innerWidth;
    c2.height = innerHeight;
    document.body.append(c2);
    const g2 = c2.getContext("2d"), cores = ["#2140ff", "#ffd23f", "#ff6a1a", "#12b886", "#14161c"];
    const ps = Array.from({ length: 140 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 160,
      y: innerHeight * 0.62,
      vx: (Math.random() - 0.5) * 17,
      vy: -9 - Math.random() * 13,
      r: Math.random() * 6.3,
      vr: (Math.random() - 0.5) * 0.4,
      w: 6 + Math.random() * 9,
      h: 3 + Math.random() * 5,
      c: cores[Math.random() * cores.length | 0]
    }));
    let t2 = 0;
    (function quadro() {
      g2.clearRect(0, 0, c2.width, c2.height);
      for (const p2 of ps) {
        p2.vy += 0.42;
        p2.vx *= 0.985;
        p2.x += p2.vx;
        p2.y += p2.vy;
        p2.r += p2.vr;
        g2.save();
        g2.translate(p2.x, p2.y);
        g2.rotate(p2.r);
        g2.globalAlpha = Math.max(0, 1 - t2 / 130);
        g2.fillStyle = p2.c;
        g2.fillRect(-p2.w / 2, -p2.h / 2, p2.w, p2.h);
        g2.restore();
      }
      if (++t2 < 130) requestAnimationFrame(quadro);
      else c2.remove();
    })();
  }
  var ac;
  function bip(tom = 880) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o2 = ac.createOscillator(), g2 = ac.createGain();
      o2.type = "sine";
      o2.frequency.setValueAtTime(tom, ac.currentTime);
      o2.frequency.exponentialRampToValueAtTime(tom * 1.5, ac.currentTime + 0.09);
      g2.gain.setValueAtTime(1e-4, ac.currentTime);
      g2.gain.exponentialRampToValueAtTime(0.16, ac.currentTime + 0.02);
      g2.gain.exponentialRampToValueAtTime(1e-4, ac.currentTime + 0.32);
      o2.connect(g2).connect(ac.destination);
      o2.start();
      o2.stop(ac.currentTime + 0.34);
    } catch {
    }
  }
  function notificar(titulo, corpo) {
    try {
      if (typeof Notification !== "undefined" && Notification.permission === "granted" && document.hidden) new Notification(titulo, { body: corpo });
    } catch {
    }
  }
  var pref = {
    ler(k2, d2) {
      try {
        const v2 = localStorage.getItem("cf-" + k2);
        return v2 == null ? d2 : JSON.parse(v2);
      } catch {
        return d2;
      }
    },
    gravar(k2, v2) {
      try {
        localStorage.setItem("cf-" + k2, JSON.stringify(v2));
      } catch {
      }
    }
  };
  var Protecao = class extends d {
    constructor() {
      super();
      this.state = { erro: null };
    }
    componentDidCatch(erro) {
      this.setState({ erro });
      console.error(erro);
    }
    render(props, { erro }) {
      if (!erro) return props.children;
      return fe`<div class="vazio" role="alert"><div class="vazio-ico"><${Ico} n="alerta" s=${26}/></div><h3>Esta tela não abriu</h3>
      <p>${String(erro && erro.message || erro).slice(0, 180)}</p>
      <button class="bt bt-cheio" onClick=${() => this.setState({ erro: null })}>Tentar de novo</button>
      <button class="bt bt-liso" onClick=${() => location.reload()}>Recarregar a página</button></div>`;
    }
  };
  var Vazio = ({ icone = "check", titulo, texto, children }) => fe`
  <div class="vazio"><div class="vazio-ico"><${Ico} n=${icone} s=${26}/></div><h3>${titulo}</h3>${texto && fe`<p>${texto}</p>`}${children}</div>`;
  function Foto({ src, alt = "", classe = "", onClick }) {
    const [ok, setOk] = G(false);
    if (!src) return fe`<div class=${cx("foto foto-vazia", classe)} onClick=${onClick}><${Ico} n="foto" s=${22}/></div>`;
    return fe`<div class=${cx("foto", ok && "foto-ok", classe)} onClick=${onClick}><img src=${src} alt=${alt} loading="lazy" draggable=${false} onLoad=${() => setOk(true)} onError=${() => setOk(true)}/></div>`;
  }
  var Selo = ({ tom = "neutro", children }) => fe`<span class=${"selo selo-" + tom}>${children}</span>`;
  function Etiqueta({ item, codigo, onCopiar, grande, brilho }) {
    const [ok, setOk] = G(false);
    if (item) return fe`<span class="etqs">${item.codigo && fe`<${Etiqueta} codigo=${item.codigo} grande=${grande} onCopiar=${onCopiar}/>`}${item.codigo2 && fe`<span class="etq-brilho"><small>brilhante</small><${Etiqueta} codigo=${item.codigo2} grande=${grande} brilho onCopiar=${onCopiar}/></span>`}</span>`;
    return fe`<button type="button" class=${cx("etiqueta", grande && "etiqueta-g", brilho && "etiqueta-brilho", ok && "etiqueta-ok")} title="Copiar código"
    onClick=${async (e2) => {
      e2.stopPropagation();
      await copiar(codigo);
      setOk(true);
      setTimeout(() => setOk(false), 1100);
      onCopiar && onCopiar();
    }}>
    <span class="etiqueta-furo"></span><span class="etiqueta-txt">${ok ? "Copiado" : codigo}</span></button>`;
  }

  // entrega/CodigoDasFotos/src/demo.js
  var FUNDOS = [["#f3efe6", "#d9d2c3"], ["#e6eef7", "#c5d3e6"], ["#f6e9e4", "#e3c9c0"], ["#e9f2ea", "#c7dccb"], ["#efeaf6", "#d2c8e4"], ["#f7f1dc", "#e6d9a8"]];
  var FORMAS = {
    tenis: (c2) => `<path d="M58 196c0-38 26-58 58-64l52-50c20-12 46-4 54 14l28 46c42 20 96 24 102 54v14H58z" fill="${c2[0]}"/><path d="M168 82c20-12 46-4 54 14l28 46c-34 4-70-10-100-42z" fill="${c2[1]}"/><path d="M150 112l34 30M168 96l34 30M186 84l30 28" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="50" y="206" width="308" height="26" rx="13" fill="#fff"/><rect x="50" y="222" width="308" height="10" rx="5" fill="${c2[2]}"/>`,
    bota: (c2) => `<path d="M128 52h86l6 98c46 14 116 20 122 52v14H118z" fill="${c2[0]}"/><path d="M128 52h86l2 30h-86z" fill="${c2[1]}"/><path d="M220 150c46 14 116 20 122 52H250c-20-12-30-30-30-52z" fill="${c2[1]}" opacity=".55"/><rect x="110" y="212" width="238" height="24" rx="8" fill="${c2[2]}"/><rect x="110" y="212" width="52" height="38" rx="6" fill="${c2[2]}"/>`,
    salto: (c2) => `<path d="M70 150c34-10 70 0 96 26l92 26c40 8 82 4 90 22l-4 10H206c-44 0-70-34-110-34l-26 4z" fill="${c2[0]}"/><path d="M70 150l8 96h18l18-74z" fill="${c2[2]}"/><path d="M258 202c40 8 82 4 90 22l-4 10h-74z" fill="${c2[1]}"/><path d="M84 152c20 24 50 30 82 24" fill="none" stroke="${c2[1]}" stroke-width="9" stroke-linecap="round"/>`,
    sandalia: (c2) => `<rect x="56" y="204" width="296" height="22" rx="11" fill="${c2[2]}"/><path d="M96 204c10-50 60-70 110-52l-10 52z" fill="${c2[0]}"/><path d="M230 204c8-26 40-38 76-30l14 30z" fill="${c2[1]}"/><path d="M196 152c30 6 56 22 70 52" fill="none" stroke="${c2[0]}" stroke-width="10" stroke-linecap="round"/>`,
    mocassim: (c2) => `<path d="M54 190c2-30 40-44 86-44l64-18c34 4 60 24 78 44 34 2 70 8 70 34v10H54z" fill="${c2[0]}"/><path d="M140 146l64-18c20 2 38 12 52 24-36 14-80 14-116-6z" fill="${c2[1]}"/><rect x="50" y="210" width="306" height="18" rx="9" fill="${c2[2]}"/>`
  };
  var CORES = [["#1f2a44", "#3d5a99", "#11151f"], ["#c2410c", "#fdba74", "#431407"], ["#f5f5f4", "#d6d3d1", "#292524"], ["#7c2d12", "#b45309", "#1c1917"], ["#be185d", "#f9a8d4", "#500724"], ["#166534", "#86efac", "#052e16"], ["#111827", "#6b7280", "#030712"], ["#a16207", "#fde68a", "#422006"], ["#1d4ed8", "#93c5fd", "#172554"], ["#9f1239", "#fecdd3", "#4c0519"]];
  function desenho(forma, cor, fundo, vira) {
    const f2 = FUNDOS[fundo % FUNDOS.length], c2 = CORES[cor % CORES.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320"><defs><radialGradient id="g" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${f2[0]}"/><stop offset="1" stop-color="${f2[1]}"/></radialGradient></defs><rect width="400" height="320" fill="url(#g)"/><ellipse cx="204" cy="252" rx="150" ry="13" fill="#000" opacity=".13"/><g transform="${vira ? "translate(400 14) scale(-1 1)" : "translate(0 14)"}">${FORMAS[forma](c2)}</g></svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  function dadosDemo() {
    const agora = Date.now(), H2 = 36e5, D2 = 864e5;
    let n2 = 0;
    const data = (t2) => new Date(t2).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" });
    const item = (marca, ref, forma, o2 = {}) => {
      n2++;
      const qt = o2.semFoto ? 0 : o2.fotos || 1 + n2 % 3, criado = agora - (o2.ha || 3) * H2;
      return {
        id: "demo" + n2,
        marca,
        ref,
        status: "pendente",
        origem: o2.lista ? "lista" : "avulso",
        nota: "",
        notaPainel: "",
        obs: "",
        codigo: "",
        motivoFoto: "",
        visto: true,
        valores: [(79.9 + n2 * 17 % 160).toFixed(2).replace(".", ",")],
        data: data(criado),
        cadastradoEm: criado,
        criado,
        enviadoEm: criado + 5 * 6e4,
        fotos: Array.from({ length: qt }, (_2, k2) => desenho(forma, n2 + k2 * 3, n2 + k2, k2 % 2 === 1)),
        ...o2.d
      };
    };
    const cod = (k2) => String(48210 + k2 * 37);
    return [
      item("MODARE", "7232.102", "tenis", { ha: 0.4 }),
      item("MODARE", "7178.129", "mocassim", { ha: 0.5, d: { nota: "cor caramelo" } }),
      item("MODARE", "7363.205", "sandalia", { ha: 2 }),
      item("BEIRA RIO", "8575.106", "salto", { ha: 1 }),
      item("BEIRA RIO", "4259.303", "bota", { ha: 2.5, d: { nota: "conferir se \xE9 a preta fosca ou a verniz" } }),
      item("VIZZANO", "1184.1101", "salto", { ha: 3 }),
      item("VIZZANO", "6459.108", "sandalia", { ha: 3.2 }),
      item("MOLEKINHA", "2562.300", "tenis", { ha: 4 }),
      item("MOLEKINHA", "2157.501", "sandalia", { ha: 4.2 }),
      item("ACTVITTA", "4802.208", "tenis", { ha: 5 }),
      item("MOLECA", "5667.320", "tenis", { ha: 1, d: { status: "rascunho", enviadoEm: null } }),
      item("MOLECA", "5770.111", "bota", { ha: 1, d: { status: "rascunho", enviadoEm: null } }),
      item("VIA MARTE", "25-1302", "bota", { ha: 30 }),
      item("VIA MARTE", "25-1410", "tenis", { ha: 54, d: { nota: "confirmar se \xE9 o modelo novo" } }),
      item("VIZZANO", "1384.103", "salto", { ha: 6, semFoto: true, d: { motivoFoto: "Falta o escrit\xF3rio mandar as fotos" } }),
      item("BEIRA RIO", "4307.100", "mocassim", { ha: 7, fotos: 1, d: { motivoFoto: "Somente foto de capa", status: "respondido", codigo: cod(1), respondidoEm: agora - 5 * H2, fotosEnviadas: true } }),
      item("MODARE", "7381.200", "tenis", { ha: 9, fotos: 1, d: { motivoFoto: "Foto de baixa qualidade", status: "respondido", codigo: cod(2), respondidoEm: agora - 6 * H2 } }),
      item("MOLEKINHA", "2716.105", "sandalia", { ha: 26, semFoto: true, d: { motivoFoto: "N\xE3o tenho fotos", conferidoNaoRecebido: true } }),
      item("MODARE", "7357.105", "sandalia", { ha: 8, d: { status: "respondido", codigo: cod(3), respondidoEm: agora - 1 * H2, visto: false } }),
      item("MODARE", "7190.100", "mocassim", { ha: 8, d: { status: "respondido", codigo: cod(4), codigo2: "48362", respondidoEm: agora - 1.1 * H2, visto: false, obs: "as fotos da cor nude est\xE3o na pasta 2" } }),
      item("BEIRA RIO", "4281.201", "salto", { ha: 10, d: { status: "respondido", codigo: cod(5), respondidoEm: agora - 3 * H2 } }),
      item("ACTVITTA", "4202.404", "tenis", { ha: 11, d: { status: "respondido", codigo: cod(6), respondidoEm: agora - 4 * H2 } }),
      item("VIA MARTE", "24-5402", "tenis", { ha: 30, d: { status: "respondido", codigo: cod(7), respondidoEm: agora - 26 * H2, enviadoSite: true } }),
      item("VIZZANO", "3068.111", "bota", { ha: 12, d: { status: "feito", codigo: cod(8), respondidoEm: agora - 6 * H2, feitoEm: agora - 2 * H2, enviadoSite: true, enviadoAtacado: true } }),
      item("MOLECA", "5296.262", "tenis", { ha: 12, d: { status: "feito", codigo: cod(9), respondidoEm: agora - 6 * H2, feitoEm: agora - 1.5 * H2, enviadoSite: true, enviadoAtacado: true } }),
      item("MODARE", "7016.490", "mocassim", { ha: 13, d: { status: "feito", codigo: cod(10), respondidoEm: agora - 7 * H2, feitoEm: agora - 0.6 * H2, enviadoSite: true, enviadoAtacado: true } }),
      ...[["BEIRA RIO", "4076.859", "salto"], ["BEIRA RIO", "9076.103", "bota"], ["MODARE", "7325.109", "sandalia"], ["VIZZANO", "6291.855", "sandalia"], ["MOLEKINHA", "2147.329", "tenis"], ["ACTVITTA", "4806.203", "tenis"], ["VIA MARTE", "23-3903", "mocassim"], ["MOLECA", "5738.107", "bota"], ["VIZZANO", "1339.403", "salto"], ["MODARE", "7372.101", "tenis"]].map(([m2, r2, f2], k2) => {
        const ha = 30 + k2 * 19;
        return item(m2, r2, f2, { ha, lista: k2 % 3 !== 0, d: { status: "feito", codigo: cod(20 + k2), respondidoEm: agora - ha * H2 + 4 * H2, feitoEm: agora - ha * H2 + 9 * H2, enviadoSite: true, enviadoAtacado: true, data: data(agora - Math.ceil(ha / 24) * D2) } });
      })
    ];
  }

  // entrega/CodigoDasFotos/src/store.js
  var K_ITENS = "codigos-fotos-v1";
  var K_FINS = "codigos-fotos-fim-v1";
  var K_USERS = "codigos-fotos-usuarios-v1";
  var K_SESSAO = "codigos-fotos-sessao-v1";
  var lerLS = (k2, d2) => {
    try {
      return JSON.parse(localStorage.getItem(k2)) ?? d2;
    } catch {
      return d2;
    }
  };
  var ouvintes = /* @__PURE__ */ new Set();
  var fila = Promise.resolve();
  var store = {
    itens: [],
    fins: [],
    user: null,
    usuarios: [],
    modo: "carregando",
    // 'supabase' | 'local' | 'demo'
    pronto: false,
    online: navigator.onLine,
    erro: "",
    usoLocal: 0,
    sb: null,
    cfg: null,
    eventos: /* @__PURE__ */ new Set(),
    assinar(f2) {
      ouvintes.add(f2);
      return () => ouvintes.delete(f2);
    },
    avisar() {
      ouvintes.forEach((f2) => f2());
    },
    emitir(tipo, dado) {
      this.eventos.forEach((f2) => f2(tipo, dado));
    },
    async iniciar() {
      addEventListener("online", () => {
        this.online = true;
        this.avisar();
      });
      addEventListener("offline", () => {
        this.online = false;
        this.avisar();
      });
      const demo = window.CF_DEMO === true || new URLSearchParams(location.search).get("demo") === "1";
      if (demo) {
        this.modo = "demo";
        this.itens = dadosDemo();
        this.user = { usuario: "demonstra\xE7\xE3o" };
        this.pronto = true;
        return this.avisar();
      }
      const cfg = window.CF_CONFIG;
      if (cfg && cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase) {
        try {
          this.cfg = cfg;
          this.sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
          const { data: s2 } = await this.sb.auth.getSession();
          if (s2 && s2.session) await this.carregarPerfil(s2.session.user);
          const { data, error } = await this.sb.from("itens").select("id,doc");
          if (error) throw error;
          this.itens = data.map((r2) => ({ ...r2.doc, id: r2.id }));
          const fr = await this.sb.from("fins").select("em");
          this.fins = (fr.data || []).map((r2) => +r2.em);
          this.sb.channel("cf-itens").on("postgres_changes", { event: "*", schema: "public", table: "itens" }, (p2) => this.remoto(p2)).on("postgres_changes", { event: "INSERT", schema: "public", table: "fins" }, (p2) => {
            this.fins = [...this.fins, +p2.new.em];
            this.avisar();
          }).subscribe();
          this.modo = "supabase";
          this.pronto = true;
          return this.avisar();
        } catch (e2) {
          console.warn("Supabase indispon\xEDvel, usando modo local:", e2);
          this.sb = null;
        }
      }
      this.modo = "local";
      this.itens = lerLS(K_ITENS, []);
      this.fins = lerLS(K_FINS, []);
      this.usuarios = lerLS(K_USERS, []);
      const sessao = lerLS(K_SESSAO, null);
      if (sessao && this.usuarios.some((u2) => u2.usuario === sessao)) this.user = { usuario: sessao };
      addEventListener("storage", (e2) => {
        if (e2.key === K_ITENS) {
          const antes = this.itens;
          this.itens = lerLS(K_ITENS, []);
          this.comparar(antes, this.itens);
          this.avisar();
        }
        if (e2.key === K_FINS) {
          this.fins = lerLS(K_FINS, []);
          this.avisar();
        }
      });
      this.medirUso();
      this.pronto = true;
      this.avisar();
    },
    // Mudança que chegou de outro aparelho
    remoto(p2) {
      const antes = this.itens;
      if (p2.eventType === "DELETE") this.itens = this.itens.filter((i2) => i2.id !== p2.old.id);
      else {
        const novo = { ...p2.new.doc, id: p2.new.id };
        this.itens = this.itens.some((i2) => i2.id === novo.id) ? this.itens.map((i2) => i2.id === novo.id ? novo : i2) : [...this.itens, novo];
      }
      this.comparar(antes, this.itens);
      this.avisar();
    },
    comparar(antes, depois) {
      const mapa = new Map(antes.map((i2) => [i2.id, i2]));
      for (const i2 of depois) {
        const a2 = mapa.get(i2.id);
        if (i2.status === "pendente" && (!a2 || a2.status !== "pendente")) this.emitir("chegou-produto", i2);
        if (i2.status === "respondido" && a2 && a2.status === "pendente") this.emitir("chegou-codigo", i2);
        if (i2.status === "feito" && a2 && a2.status !== "feito") this.emitir("no-site", i2);
        if (i2.fotosEnviadas && a2 && !a2.fotosEnviadas) this.emitir("fotos-enviadas", i2);
      }
    },
    /* ----- gravação ----- */
    persistir(up = [], del = []) {
      if (this.modo === "demo") return;
      if (this.modo === "local") {
        try {
          localStorage.setItem(K_ITENS, JSON.stringify(this.itens));
          this.erro = "";
        } catch {
          this.erro = "O armazenamento deste navegador est\xE1 cheio. Fa\xE7a um backup em Configura\xE7\xF5es e apague itens antigos.";
        }
        return this.medirUso();
      }
      fila = fila.then(async () => {
        try {
          if (up.length) {
            if (this.user) {
              const r2 = await this.sb.from("itens").upsert(up.map((d2) => ({ id: d2.id, doc: d2 })));
              if (r2.error) throw r2.error;
            } else for (const d2 of up) {
              const r2 = await this.sb.from("itens").update({ doc: d2, atualizado: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", d2.id);
              if (r2.error) throw r2.error;
            }
          }
          if (del.length) {
            const r2 = await this.sb.from("itens").delete().in("id", del);
            if (r2.error) throw r2.error;
          }
          if (this.erro) {
            this.erro = "";
            this.avisar();
          }
        } catch (e2) {
          this.erro = "N\xE3o foi poss\xEDvel salvar: " + (e2.message || e2) + ". Confira a internet e tente de novo.";
          this.avisar();
        }
      });
    },
    medirUso() {
      try {
        let n2 = 0;
        for (const k2 in localStorage) if (Object.hasOwn(localStorage, k2)) n2 += localStorage[k2].length;
        this.usoLocal = Math.min(1, n2 * 2 / (5 * 1024 * 1024));
      } catch {
        this.usoLocal = 0;
      }
    },
    novo(p2) {
      return { id: uid(), marca: (p2.marca || "").trim().toUpperCase(), ref: (p2.ref || "").trim(), nota: p2.nota || "", notaPainel: "", motivoFoto: p2.motivoFoto || "", valores: p2.valores || [], data: p2.data || hojeTxt(), fotos: p2.fotos || [], status: p2.status || "rascunho", origem: p2.origem || "avulso", cadastradoEm: Date.now(), criado: Date.now(), codigo: "", obs: "", visto: true };
    },
    adicionar(lista) {
      const novos = lista.map((p2) => this.novo(p2));
      this.itens = [...this.itens, ...novos];
      this.persistir(novos);
      this.avisar();
      return novos;
    },
    mudar(id, patch) {
      this.mudarVarios([id], patch);
    },
    mudarVarios(ids, patch) {
      const set = new Set(ids), up = [];
      this.itens = this.itens.map((i2) => {
        if (!set.has(i2.id)) return i2;
        const n2 = { ...i2, ...typeof patch === "function" ? patch(i2) : patch };
        up.push(n2);
        return n2;
      });
      this.persistir(up);
      this.avisar();
    },
    apagar(ids) {
      const set = new Set(ids);
      this.itens = this.itens.filter((i2) => !set.has(i2.id));
      this.persistir([], [...set]);
      this.avisar();
    },
    registrarFim() {
      const t2 = Date.now();
      this.fins = [...this.fins, t2];
      if (this.modo === "supabase") this.sb.from("fins").insert({ em: t2 }).then(() => {
      });
      if (this.modo === "local") localStorage.setItem(K_FINS, JSON.stringify(this.fins));
    },
    /* ----- fotos: reduz para no máximo 1000 px antes de guardar ----- */
    async lerFotos(arquivos) {
      const out = [];
      for (const f2 of Array.from(arquivos || []).filter((a2) => a2.type.startsWith("image/"))) {
        const url = await reduzir(f2);
        if (!url) continue;
        if (this.modo === "supabase") {
          try {
            const blob = await (await fetch(url)).blob(), caminho = Date.now() + "-" + uid() + ".jpg";
            const r2 = await this.sb.storage.from("fotos").upload(caminho, blob, { contentType: "image/jpeg" });
            if (r2.error) throw r2.error;
            out.push(this.sb.storage.from("fotos").getPublicUrl(caminho).data.publicUrl);
          } catch (e2) {
            this.erro = "N\xE3o foi poss\xEDvel enviar a foto: " + (e2.message || e2);
            this.avisar();
          }
        } else out.push(url);
      }
      return out;
    },
    /* ----- acessos ----- */
    email(u2) {
      return u2 + "@" + (this.cfg && this.cfg.dominioEmail || "calcados24h.app");
    },
    async carregarPerfil(authUser) {
      const { data } = await this.sb.from("perfis").select("id,usuario,papel").eq("id", authUser.id).maybeSingle();
      this.user = { id: authUser.id, usuario: data && data.usuario || (authUser.email || "").split("@")[0] };
    },
    async entrar(usuario, senha) {
      const u2 = usuario.trim().toLowerCase();
      if (this.modo === "demo") {
        this.user = { usuario: u2 || "demonstra\xE7\xE3o" };
        this.avisar();
        return "";
      }
      if (this.modo === "supabase") {
        const { data, error } = await this.sb.auth.signInWithPassword({ email: this.email(u2), password: senha });
        if (error) return "Usu\xE1rio ou senha n\xE3o conferem.";
        await this.carregarPerfil(data.user);
        this.avisar();
        return "";
      }
      if (!this.usuarios.length) {
        const e2 = validarAcesso(u2, senha);
        if (e2) return e2;
        this.usuarios = [{ id: uid(), usuario: u2, senha: await resumo(senha) }];
        localStorage.setItem(K_USERS, JSON.stringify(this.usuarios));
      } else {
        const x2 = this.usuarios.find((a2) => a2.usuario === u2);
        if (!x2 || x2.senha !== await resumo(senha)) return "Usu\xE1rio ou senha n\xE3o conferem.";
      }
      this.user = { usuario: u2 };
      localStorage.setItem(K_SESSAO, JSON.stringify(u2));
      this.avisar();
      return "";
    },
    async sair() {
      if (this.modo === "supabase") await this.sb.auth.signOut();
      if (this.modo === "local") localStorage.removeItem(K_SESSAO);
      this.user = null;
      this.avisar();
    },
    async listarAcessos() {
      if (this.modo === "supabase") {
        const { data } = await this.sb.from("perfis").select("id,usuario,papel").order("usuario");
        this.usuarios = data || [];
      }
      if (this.modo === "demo") this.usuarios = [{ id: "1", usuario: "demonstra\xE7\xE3o" }, { id: "2", usuario: "loja" }];
      this.avisar();
    },
    async criarAcesso(usuario, senha) {
      const u2 = usuario.trim().toLowerCase(), e2 = validarAcesso(u2, senha);
      if (e2) return e2;
      if (this.usuarios.some((a2) => a2.usuario === u2)) return "J\xE1 existe um acesso com esse usu\xE1rio.";
      if (this.modo === "demo") return "Na demonstra\xE7\xE3o nada \xE9 salvo.";
      if (this.modo === "supabase") {
        const tmp = window.supabase.createClient(this.cfg.supabaseUrl, this.cfg.supabaseAnonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: "cf-tmp" } });
        const { data, error } = await tmp.auth.signUp({ email: this.email(u2), password: senha });
        if (error || !data.user) return "N\xE3o foi poss\xEDvel criar: " + (error && error.message || "tente de novo");
        const r2 = await this.sb.from("perfis").insert({ id: data.user.id, usuario: u2, papel: "admin" });
        if (r2.error) return "Acesso criado, mas o perfil n\xE3o foi salvo: " + r2.error.message;
      } else {
        this.usuarios = [...this.usuarios, { id: uid(), usuario: u2, senha: await resumo(senha) }];
        localStorage.setItem(K_USERS, JSON.stringify(this.usuarios));
      }
      await this.listarAcessos();
      return "";
    },
    async removerAcesso(x2) {
      if (this.modo === "supabase") {
        const r2 = await this.sb.from("perfis").delete().eq("id", x2.id);
        if (r2.error) return r2.error.message;
      }
      if (this.modo === "local") {
        this.usuarios = this.usuarios.filter((a2) => a2.id !== x2.id);
        localStorage.setItem(K_USERS, JSON.stringify(this.usuarios));
      }
      await this.listarAcessos();
      return "";
    },
    /* ----- backup ----- */
    backup() {
      return JSON.stringify({ app: "codigos-das-fotos", exportadoEm: (/* @__PURE__ */ new Date()).toISOString(), itens: this.itens, fins: this.fins }, null, 1);
    },
    restaurar(txt) {
      const d2 = JSON.parse(txt), lista = Array.isArray(d2) ? d2 : d2.itens;
      if (!Array.isArray(lista) || lista.some((i2) => !i2 || !i2.id || !("ref" in i2))) throw new Error("Arquivo de backup inv\xE1lido.");
      const novos = new Set(lista.map((i2) => i2.id)), sumiram = this.itens.filter((i2) => !novos.has(i2.id)).map((i2) => i2.id);
      this.itens = lista;
      this.persistir(lista, sumiram);
      this.avisar();
      return lista.length;
    }
  };
  var validarAcesso = (u2, s2) => !/^[a-z0-9._-]{3,}$/.test(u2) ? "O usu\xE1rio precisa de pelo menos 3 letras, sem espa\xE7os." : (s2 || "").length < 6 ? "A senha precisa de pelo menos 6 caracteres." : "";
  async function resumo(s2) {
    const b2 = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("cf:" + s2));
    return [...new Uint8Array(b2)].map((x2) => x2.toString(16).padStart(2, "0")).join("");
  }
  function reduzir(arquivo, max = 1e3) {
    return new Promise((ok) => {
      const img = new Image(), url = URL.createObjectURL(arquivo);
      img.onload = () => {
        const k2 = Math.min(1, max / Math.max(img.width, img.height)), c2 = document.createElement("canvas");
        c2.width = Math.round(img.width * k2);
        c2.height = Math.round(img.height * k2);
        const g2 = c2.getContext("2d");
        g2.fillStyle = "#fff";
        g2.fillRect(0, 0, c2.width, c2.height);
        g2.drawImage(img, 0, 0, c2.width, c2.height);
        URL.revokeObjectURL(url);
        ok(c2.toDataURL("image/jpeg", 0.86));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        ok(null);
      };
      img.src = url;
    });
  }
  function useStore() {
    const [, set] = G(0);
    J(() => store.assinar(() => set((n2) => n2 + 1)), []);
    return store;
  }

  // entrega/CodigoDasFotos/src/ui.js
  var ouv = /* @__PURE__ */ new Set();
  var ui = {
    avisos: [],
    dialogo: null,
    zoom: null,
    paleta: false,
    buscaInicial: "",
    avisar() {
      ouv.forEach((f2) => f2());
    },
    aviso(texto, tom = "ok", acao) {
      const a2 = { id: Math.random(), texto, tom, acao };
      this.avisos = [...this.avisos.slice(-3), a2];
      this.avisar();
      setTimeout(() => {
        this.avisos = this.avisos.filter((x2) => x2 !== a2);
        this.avisar();
      }, acao ? 6500 : 3400);
    },
    // { titulo, texto, confirmar, cancelar, perigo, extra, campos:[{nome,rotulo,valor,grande,dica}] } → valores, true ou null
    perguntar(o2) {
      return new Promise((ok) => {
        this.dialogo = { ...o2, ok };
        this.avisar();
      });
    },
    ampliar(fotos, i2 = 0, legenda = "") {
      if (fotos && fotos.length) {
        this.zoom = { fotos, i: i2, legenda };
        this.avisar();
      }
    }
  };
  function useUi() {
    const [, s2] = G(0);
    J(() => {
      const f2 = () => s2((n2) => n2 + 1);
      ouv.add(f2);
      return () => ouv.delete(f2);
    }, []);
    return ui;
  }

  // entrega/CodigoDasFotos/src/escritorio.js
  var chegada = (i2) => i2.enviadoEm || i2.cadastradoEm || i2.criado || 0;
  function Vitrine({ item }) {
    const [k2, setK] = G(0);
    const ref = useInclina(6);
    J(() => setK(0), [item.id]);
    const fotos = item.fotos || [];
    if (!fotos.length) return fe`<div class="vitrine vitrine-vazia"><${Ico} n="foto" s=${34}/><p>Sem foto cadastrada</p><span>${rotuloMotivo(item.motivoFoto) || "Esta refer\xEAncia foi cadastrada sem imagem."}</span></div>`;
    return fe`<div class="vitrine">
    <div class="vitrine-cena" ref=${ref}>
      <button class="vitrine-foto" key=${item.id + k2} onClick=${() => ui.ampliar(fotos, k2, `${item.marca} ${item.ref}`)} aria-label="Ampliar foto">
        <img src=${fotos[k2]} alt=${`${item.marca} ${item.ref}`} draggable=${false}/><span class="vitrine-brilho"></span>
        <span class="vitrine-lupa"><${Ico} n="lupa" s=${16}/> Ampliar</span>
      </button>
    </div>
    ${fotos.length > 1 && fe`<div class="vitrine-tira">${fotos.map((f2, x2) => fe`<button class=${x2 === k2 ? "on" : ""} onClick=${() => setK(x2)} aria-label=${"Foto " + (x2 + 1)}><img src=${f2} alt=""/></button>`)}</div>`}
  </div>`;
  }
  function Ficha({ item, modo, aoResolver }) {
    const [codigo, setCodigo] = G(""), [codigo2, setCodigo2] = G(""), [obs, setObs] = G("");
    const [carimbo, setCarimbo] = G("");
    const campo = Q(null);
    J(() => {
      setCodigo("");
      setCodigo2("");
      setObs("");
      setCarimbo("");
      if (item.status !== "respondido" && matchMedia("(min-width: 900px)").matches) setTimeout(() => campo.current?.focus(), 60);
    }, [item.id]);
    const enviar = async () => {
      const r2 = await ui.perguntar({
        titulo: "Enviar este c\xF3digo para colocar nas fotos?",
        texto: `${item.marca} \xB7 ${item.ref}`,
        confirmar: "Enviar c\xF3digo",
        campos: [{ nome: "codigo", rotulo: "C\xF3digo das cores comuns", valor: codigo.trim(), grande: true }, { nome: "codigo2", rotulo: "C\xF3digo do brilhante: dourado, prata, verniz (se tiver)", valor: codigo2.trim(), grande: true, brilho: true }, { nome: "obs", rotulo: "Observa\xE7\xE3o (opcional)", valor: obs.trim(), dica: "Ex.: fotos da cor nude est\xE3o na pasta 2" }]
      });
      if (!r2) return campo.current?.focus();
      const c2 = (r2.codigo || "").trim(), c22 = (r2.codigo2 || "").trim();
      if (!c2 && !c22) {
        ui.aviso("Digite o c\xF3digo antes de enviar.", "erro");
        return campo.current?.focus();
      }
      setCarimbo(c2 || c22);
      setTimeout(() => {
        store.mudar(item.id, { status: "respondido", codigo: c2, codigo2: c22, obs: (r2.obs || "").trim(), respondidoEm: Date.now(), visto: false });
        ui.aviso(`C\xF3digo enviado: ${item.ref} \u2014 ${[c2, c22].filter(Boolean).join(" e ")}`);
        aoResolver(item);
      }, 620);
    };
    const tam = Math.max(26, 58 - Math.max(0, codigo.length - 5) * 3.4);
    return fe`<article class=${cx("ficha", carimbo && "ficha-carimbada")} key=${item.id}>
    <${Vitrine} item=${item}/>
    <div class="ficha-lado">
      <header class="ficha-cab">
        <span class="ficha-marca">${item.marca}</span>
        <h2>${item.ref}</h2>
        <dl class="ficha-dados">
          ${valorTxt(item) && fe`<div><dt>Valor no Bling</dt><dd>${valorTxt(item)}</dd></div>`}
          <div><dt>Fotos de</dt><dd>${item.data || dia(chegada(item))}</dd></div>
          <div><dt>Chegou</dt><dd class=${atrasada(item) ? "atraso" : ""}>${ehHoje(chegada(item)) ? "hoje, " + hora(chegada(item)) : dia(chegada(item))}</dd></div>
        </dl>
      </header>
      ${item.nota && fe`<div class="recado recado-obs" role="note"><span class="recado-obs-ico"><${Ico} n="alerta" s=${20} w=${2}/></span><div><b>Leia antes de preencher</b><p>${item.nota}</p></div></div>`}
      ${faltaFoto(item) && fe`<div class="falta" role="note">
        <div class="falta-cab"><span class="falta-ico"><${Ico} n="foto" s=${20} w=${2}/></span><div><b>${temCod(item) ? "Faltam as fotos" : "Faltam as fotos e o c\xF3digo"}</b><p>${rotuloMotivo(item.motivoFoto)}</p></div></div>
        <ul class="falta-lista">
          <li class="nao"><${Ico} n="x" s=${14} w=${2.6}/> Fotos: faltam</li>
          <li class=${temCod(item) ? "sim" : "nao"}><${Ico} n=${temCod(item) ? "check" : "x"} s=${14} w=${2.6}/> Código: ${temCod(item) ? "j\xE1 enviado" : "falta preencher"}</li>
        </ul>
        <small>${temCod(item) ? "S\xF3 aviso: quando as fotos chegarem, o recebimento \xE9 confirmado no painel." : "Pode preencher o c\xF3digo normalmente. O aviso das fotos continua at\xE9 o recebimento ser confirmado no painel."}</small>
      </div>`}

      ${item.status === "pendente" || item.status === "naosei" ? fe`
        <form class="codigo" onSubmit=${(e2) => {
      e2.preventDefault();
      if (codigo.trim() || codigo2.trim()) enviar();
    }}>
          <label for="campo-codigo">Código das cores <small>branco, preto, amarelo…</small></label>
          <div class="codigo-caixa" data-brilho>
            <input id="campo-codigo" ref=${campo} value=${codigo} inputmode="text" autocomplete="off" spellcheck=${false} placeholder="Digite o código" style=${`font-size:${tam}px`} onInput=${(e2) => setCodigo(e2.target.value)}/>
            <span class="codigo-tecla">Enter</span>
          </div>
          <label for="campo-codigo2">Código do brilhante <small>dourado, prata, ouro, verniz — só se tiver</small></label>
          <div class="codigo-caixa codigo-caixa-brilho" data-brilho>
            <input id="campo-codigo2" value=${codigo2} inputmode="text" autocomplete="off" spellcheck=${false} placeholder="Outro código, se houver" onInput=${(e2) => setCodigo2(e2.target.value)}/>
          </div>
          <label class="campo codigo-obs-campo"><span>Observação (opcional)</span><input class="entrada" value=${obs} placeholder="Algum aviso sobre este código ou as fotos" onInput=${(e2) => setObs(e2.target.value)}/></label>
          <div class="codigo-acoes">
            <button type="submit" class="bt bt-cheio bt-grande" data-ima disabled=${!codigo.trim() && !codigo2.trim()}><${Ico} n="enviar"/> Enviar ${codigo.trim() && codigo2.trim() ? "os dois c\xF3digos" : "c\xF3digo"}</button>
          </div>
        </form>` : fe`
        <div class="codigo codigo-pronto">
          <label>Código já enviado</label>
          ${temCod(item) && fe`<${Etiqueta} item=${item} grande onCopiar=${() => ui.aviso("C\xF3digo copiado")}/>`}
          ${item.obs && fe`<p class="codigo-obs">Sua observação: ${item.obs}</p>`}
        </div>`}

    </div>
    ${carimbo && fe`<div class="carimbo" aria-hidden="true"><span>${carimbo}</span></div>`}
  </article>`;
  }
  function Carrossel({ titulo, texto }) {
    const s2 = useStore();
    const feitos = Y(() => s2.itens.filter((i2) => i2.status === "feito" && i2.fotos && i2.fotos[0]).sort((a2, b2) => (b2.feitoEm || 0) - (a2.feitoEm || 0)).slice(0, 24), [s2.itens]);
    if (!feitos.length) return fe`<${Vazio} icone="check" titulo=${titulo} texto=${texto}/>`;
    const voltas = feitos.length < 6 ? [0, 1, 2, 3] : [0, 1];
    return fe`<div class="zerada">
    <div class="zerada-txt"><span class="vazio-ico"><${Ico} n="check" s=${26}/></span><h3>${titulo}</h3><p>${texto}</p></div>
    <p class="zerada-sub">Já publicados no site</p>
    <div class="carrossel" style=${`--dur:${Math.max(24, feitos.length * voltas.length * 2.2)}s`}><div class="carrossel-fita">
      ${voltas.map((v2) => feitos.map((i2) => fe`<button class="carrossel-item" key=${v2 + i2.id} aria-hidden=${v2 > 0} tabindex=${v2 > 0 ? -1 : 0} onClick=${() => ui.ampliar(i2.fotos, 0, `${i2.marca} ${i2.ref}`)}>
        <img src=${i2.fotos[0]} alt=${`${i2.marca} ${i2.ref}`} loading="lazy" draggable=${false}/>
        <span class="carrossel-txt"><small>${i2.marca} · ${ehHoje(i2.feitoEm) ? "hoje" : dia(i2.feitoEm)}</small><b>${i2.ref}</b>${temCod(i2) && fe`<em>${codTxt(i2)}</em>`}</span>
      </button>`))}
    </div></div>
  </div>`;
  }
  function VisaoGeral({ grupos, novos, abrir: abrir2, total }) {
    const s2 = useStore();
    const [som, setSom] = G(pref.ler("som", true));
    const [perm, setPerm] = G(typeof Notification === "undefined" ? "sem" : Notification.permission);
    const hoje = s2.itens.filter((i2) => ehHoje(i2.respondidoEm) && i2.status !== "naosei").length;
    const noSite = s2.itens.filter((i2) => i2.status === "feito" && ehHoje(i2.feitoEm)).length;
    if (!total) return fe`<${Carrossel} titulo="Fila zerada" texto="Nenhuma referência esperando código. Quando chegarem produtos novos, eles aparecem aqui na hora."/>`;
    return fe`<div class="geral">
    <div class="geral-frase">
      <p class="geral-data">${(/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</p>
      <h2><b><${Rola} v=${total}/></b> ${total === 1 ? "refer\xEAncia espera" : "refer\xEAncias esperam"} o código das fotos</h2>
      <p class="geral-sub">Hoje você já enviou ${hoje} ${hoje === 1 ? "c\xF3digo" : "c\xF3digos"} e ${noSite} ${noSite === 1 ? "produto entrou" : "produtos entraram"} no site.</p>
      ${novos > 0 && fe`<p class="geral-novos"><i></i>${novos} ${novos === 1 ? "chegou" : "chegaram"} depois da sua última visita</p>`}
    </div>
    <div class="geral-marcas">${grupos.map((g2, k2) => fe`
      <button class="marca-cartao" data-brilho style=${`--k:${k2}`} onClick=${() => abrir2(g2.itens[0].id)}>
        <span class="marca-pilha">${g2.itens.slice(0, 3).map((i2, x2) => fe`<${Foto} src=${i2.fotos && i2.fotos[0]} classe=${"pilha-" + x2}/>`)}</span>
        <span class="marca-cartao-txt"><b>${g2.marca}</b><span>${g2.itens.length} ${g2.itens.length === 1 ? "refer\xEAncia" : "refer\xEAncias"}</span></span>
        <span class="marca-cartao-ir">Começar <${Ico} n="seta" s=${16}/></span>
      </button>`)}</div>
    <div class="geral-avisos">
      <button class=${cx("chave", som && "on")} onClick=${() => {
      pref.gravar("som", !som);
      setSom(!som);
    }} role="switch" aria-checked=${som}><i></i><${Ico} n="som" s=${16}/> Som quando chega produto novo</button>
      ${perm === "default" && fe`<button class="bt bt-liso bt-p" onClick=${async () => setPerm(await Notification.requestPermission())}><${Ico} n="sino" s=${16}/> Ativar notificações do navegador</button>`}
      ${perm === "granted" && fe`<span class="dica-linha"><${Ico} n="sino" s=${16}/> Notificações ativadas</span>`}
      <span class="dica-linha dica-teclas"><${Ico} n="teclado" s=${16}/> <kbd>↑</kbd><kbd>↓</kbd> navegar <kbd>Enter</kbd> enviar <kbd>/</kbd> buscar</span>
    </div>
  </div>`;
  }
  function ResumoPend({ filtro, setFiltro, irFotos }) {
    const s2 = useStore();
    const n2 = (t2) => s2.itens.filter((i2) => i2.status !== "rascunho" && tipoPend(i2) === t2).length;
    const caixas = [
      ["fc", "Faltam fotos e c\xF3digo", "N\xE3o tem as fotos oficiais nem o c\xF3digo.", "foto"],
      ["c", "Falta s\xF3 o c\xF3digo", "As fotos est\xE3o aqui; o c\xF3digo n\xE3o veio no mesmo dia.", "etiqueta"],
      ["f", "Faltam s\xF3 as fotos", "O c\xF3digo j\xE1 chegou. Fica na tela \u201CFaltam fotos\u201D.", "check"]
    ];
    return fe`<div class="resumo-pend">${caixas.map(([t2, titulo, texto, ico]) => fe`
    <button class=${cx("resumo-caixa resumo-" + t2, filtro === t2 && "on")} onClick=${() => t2 === "f" ? irFotos() : setFiltro(filtro === t2 ? "" : t2)}>
      <span class="resumo-ico"><${Ico} n=${ico} s=${18} w=${2}/></span>
      <b><${Rola} v=${n2(t2)}/></b>
      <span class="resumo-txt"><strong>${titulo}</strong><small>${texto}</small></span>
      <em>${t2 === "f" ? "Abrir" : filtro === t2 ? "Mostrando s\xF3 estes" : "Filtrar"}</em>
    </button>`)}</div>`;
  }
  function Bancada({ modo, lista: listaTotal, vazio, ir }) {
    const [sel, setSel] = G(null), [tipo, setTipo] = G("");
    const lista = Y(() => tipo ? listaTotal.filter((i2) => tipoPend(i2) === tipo) : listaTotal, [listaTotal, tipo]);
    const [q2, setQ] = G(ui.buscaInicial || "");
    const [fechadas, setFechadas] = G({});
    const vistoAte = Q(pref.ler("esc-visto", 0));
    J(() => {
      const t2 = setTimeout(() => pref.gravar("esc-visto", Date.now()), 4e3);
      return () => clearTimeout(t2);
    }, []);
    const filtrada = Y(() => lista.filter((i2) => bate(i2, q2)).sort((a2, b2) => chegada(a2) - chegada(b2)), [lista, q2]);
    const grupos = Y(() => porMarca(filtrada), [filtrada]);
    const ordem = Y(() => grupos.flatMap((g2) => fechadas[g2.marca] ? [] : g2.itens), [grupos, fechadas]);
    const item = lista.find((i2) => i2.id === sel) || null;
    const ehNovo = (i2) => chegada(i2) > vistoAte.current && vistoAte.current > 0;
    const novos = lista.filter(ehNovo).length;
    J(() => {
      if (ui.buscaInicial && filtrada.length === 1) setSel(filtrada[0].id);
    }, []);
    const aoResolver = (feito) => {
      const resto = ordem.filter((i2) => i2.id !== feito.id);
      const mesma = resto.filter((i2) => i2.marca === feito.marca);
      const depois = mesma.find((i2) => chegada(i2) >= chegada(feito)) || mesma[0] || (modo === "espera" ? resto[0] : null);
      setSel(depois ? depois.id : null);
      if (modo !== "semfoto" && !store.itens.some((i2) => i2.status === "pendente")) {
        store.registrarFim();
        festa();
        ui.aviso("Tudo preenchido. N\xE3o h\xE1 mais nada esperando c\xF3digo.");
      }
    };
    J(() => {
      const k2 = (e2) => {
        if (ui.dialogo || ui.zoom || ui.paleta) return;
        const digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(e2.target.tagName);
        const sobe = e2.key === "ArrowUp" || !digitando && e2.key === "k", desce = e2.key === "ArrowDown" || !digitando && e2.key === "j";
        if (!sobe && !desce) return;
        if (digitando && e2.target.matches("[data-busca]") === false && !/^campo-codigo/.test(e2.target.id)) return;
        e2.preventDefault();
        const idx = ordem.findIndex((i2) => i2.id === sel);
        const prox = ordem[Math.max(0, Math.min(ordem.length - 1, idx + (desce ? 1 : -1)))] || ordem[0];
        if (prox) {
          setSel(prox.id);
          document.querySelector(`[data-linha="${prox.id}"]`)?.scrollIntoView({ block: "nearest" });
        }
      };
      addEventListener("keydown", k2);
      return () => removeEventListener("keydown", k2);
    }, [ordem, sel]);
    return fe`${modo === "pend" && fe`<${ResumoPend} filtro=${tipo} setFiltro=${(t2) => {
      setTipo(t2);
      setSel(null);
    }} irFotos=${() => ir("semfoto")}/>`}
  <div class=${cx("bancada", item && "bancada-aberta", !lista.length && "bancada-zerada")}>
    <aside class="fila">
      <div class="busca"><${Ico} n="busca" s=${16}/><input data-busca placeholder="Buscar marca ou referência" value=${q2} onInput=${(e2) => setQ(e2.target.value)}/><kbd>/</kbd></div>
      <div class="fila-lista">
        ${grupos.map((g2) => fe`<section class="fila-grupo" key=${g2.marca}>
          <button class="fila-marca" onClick=${() => setFechadas({ ...fechadas, [g2.marca]: !fechadas[g2.marca] })} aria-expanded=${!fechadas[g2.marca]}>
            <span class=${cx("fila-seta", fechadas[g2.marca] && "fechada")}><${Ico} n="baixo" s=${14} w=${2}/></span><b>${g2.marca}</b><span class="fila-qt">${g2.itens.length}</span></button>
          <div class=${cx("fila-itens", fechadas[g2.marca] && "fechado")}><div>
            ${g2.itens.map((i2, k2) => fe`<button class=${cx("linha", i2.id === sel && "on")} key=${i2.id} data-linha=${i2.id} style=${`--k:${Math.min(k2, 12)}`} onClick=${() => setSel(i2.id)}>
              <${Foto} src=${i2.fotos && i2.fotos[0]}/>
              <span class="linha-txt"><b>${i2.ref}</b><span>${valorTxt(i2) || "Fotos de " + (i2.data || "")}</span></span>
              <span class="linha-fim">
                ${i2.nota && fe`<span class="selo-obs" title=${"Observa\xE7\xE3o: " + i2.nota}><${Ico} n="alerta" s=${13} w=${2.2}/> obs.</span>`}
                ${ehNovo(i2) && fe`<i class="ponto-novo" title="Chegou depois da sua última visita"></i>`}
                ${atrasada(i2) && modo === "pend" && fe`<${Selo} tom="alerta">falta só o código · desde ${dia(chegada(i2)).slice(0, 5)}</${Selo}>`}
                ${faltaFoto(i2) && fe`<${Selo} tom="alerta">${temCod(i2) ? "falta foto" : "falta foto e c\xF3digo"}</${Selo}>`}
                ${temCod(i2) ? fe`<span class="linha-cod">${codTxt(i2)}</span>` : fe`<span class="linha-nf">${(i2.fotos || []).length} ${(i2.fotos || []).length === 1 ? "foto" : "fotos"}</span>`}
              </span>
            </button>`)}</div></div>
        </section>`)}
        ${!grupos.length && fe`<p class="fila-nada">${q2 ? `Nada encontrado para \u201C${q2}\u201D.` : vazio.titulo}</p>`}
      </div>
    </aside>
    <section class="mesa">
      ${item && fe`<button class="bt bt-liso bt-p mesa-voltar" onClick=${() => setSel(null)}><${Ico} n="voltar" s=${16}/> Voltar para a lista</button>`}
      ${item ? fe`<${Ficha} item=${item} modo=${modo} aoResolver=${aoResolver}/>` : modo === "espera" ? fe`<${VisaoGeral} grupos=${porMarca(lista)} novos=${novos} total=${lista.length} abrir=${setSel}/>` : lista.length ? fe`<${Vazio} icone="foto" titulo=${vazio.escolha} texto="Selecione uma referência na lista ao lado para ver as fotos e os detalhes."/>` : fe`<${Vazio} icone="check" titulo=${vazio.titulo} texto=${vazio.texto}/>`}
    </section>
  </div>`;
  }
  function Historico() {
    const s2 = useStore();
    const [q2, setQ] = G(ui.buscaInicial || ""), [marca, setMarca] = G(""), [periodo, setPeriodo] = G(30), [sit, setSit] = G("");
    const situacao = () => "site";
    const base = Y(() => s2.itens.filter((i2) => i2.status === "feito" || i2.enviadoSite || i2.enviadoAtacado), [s2.itens]);
    const marcas = Y(() => [...new Set(base.map((i2) => i2.marca))].sort(), [base]);
    const lista = Y(() => {
      const corte = periodo ? Date.now() - periodo * 864e5 : 0;
      return base.filter((i2) => bate(i2, q2) && (!marca || i2.marca === marca) && (!sit || situacao(i2) === sit) && (i2.feitoEm || i2.respondidoEm || 0) >= corte).sort((a2, b2) => (b2.respondidoEm || 0) - (a2.respondidoEm || 0));
    }, [base, q2, marca, periodo, sit]);
    const dias = Y(() => {
      const m2 = /* @__PURE__ */ new Map();
      for (const i2 of lista) {
        const k2 = new Date(i2.respondidoEm || i2.feitoEm || 0).toDateString();
        if (!m2.has(k2)) m2.set(k2, []);
        m2.get(k2).push(i2);
      }
      return [...m2.values()];
    }, [lista]);
    const rot = { site: "No site", naosei: "Sem c\xF3digo", aguardando: "Aguardando publica\xE7\xE3o" };
    const csv = () => {
      const c2 = (v2) => `"${String(v2 ?? "").replace(/"/g, '""')}"`;
      const linhas = [
        ["Marca", "Refer\xEAncia", "C\xF3digo", "Situa\xE7\xE3o", "Faltam fotos", "C\xF3digo enviado em", "Entrou no site em", "Observa\xE7\xE3o"].map(c2).join(";"),
        ...lista.map((i2) => [i2.marca, i2.ref, codTxt(i2), rot[situacao(i2)], faltaFoto(i2) ? "sim" : "n\xE3o", i2.respondidoEm ? dia(i2.respondidoEm) + " " + hora(i2.respondidoEm) : "", i2.feitoEm ? dia(i2.feitoEm) + " " + hora(i2.feitoEm) : "", i2.obs].map(c2).join(";"))
      ];
      baixar(`historico-codigos-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`, "\uFEFF" + linhas.join("\r\n"), "text/csv;charset=utf-8");
      ui.aviso(`Planilha exportada com ${lista.length} ${lista.length === 1 ? "linha" : "linhas"}`);
    };
    return fe`<div class="hist">
    <div class="barra">
      <div class="busca"><${Ico} n="busca" s=${16}/><input data-busca placeholder="Buscar referência, marca, código ou observação" value=${q2} onInput=${(e2) => setQ(e2.target.value)}/><kbd>/</kbd></div>
      <select class="sel" value=${marca} onChange=${(e2) => setMarca(e2.target.value)} aria-label="Marca"><option value="">Todas as marcas</option>${marcas.map((m2) => fe`<option value=${m2}>${m2}</option>`)}</select>
      <div class="segmento" role="group" aria-label="Período">${[[7, "7 dias"], [30, "30 dias"], [90, "90 dias"], [0, "Tudo"]].map(([v2, r2]) => fe`<button class=${periodo === v2 ? "on" : ""} onClick=${() => setPeriodo(v2)}>${r2}</button>`)}</div>
      <button class="bt bt-contorno" onClick=${csv} disabled=${!lista.length}><${Ico} n="baixar"/> Exportar CSV</button>
    </div>
    ${!lista.length ? fe`<${Vazio} icone="historico" titulo="Nada neste filtro" texto="Aqui só aparecem os produtos já feitos. Mude o período, a marca ou a busca para ver outros."/>` : fe`
    <div class="tabela-rolo"><table class="tabela">
      <thead><tr><th></th><th>Marca</th><th>Referência</th><th>Código</th><th>Situação</th><th>Enviado</th><th>No site</th><th>Observação</th></tr></thead>
      ${dias.map((d2) => fe`<tbody key=${d2[0].id}>
        <tr class="tabela-dia"><td colspan="8"><b>${diaLongo(d2[0].respondidoEm || d2[0].feitoEm)}</b><span>${d2.length} ${d2.length === 1 ? "c\xF3digo" : "c\xF3digos"}</span></td></tr>
        ${d2.map((i2) => fe`<tr key=${i2.id}>
          <td><${Foto} src=${i2.fotos && i2.fotos[0]} onClick=${() => ui.ampliar(i2.fotos, 0, `${i2.marca} ${i2.ref}`)}/></td>
          <td>${i2.marca}</td><td><b>${i2.ref}</b></td>
          <td>${temCod(i2) ? fe`<${Etiqueta} item=${i2} onCopiar=${() => ui.aviso("C\xF3digo copiado")}/>` : "\u2014"}</td>
          <td><${Selo} tom=${{ site: "ok", naosei: "neutro", aguardando: "azul" }[situacao(i2)]}>${rot[situacao(i2)]}</${Selo}></td>
          <td class="num">${dia(i2.respondidoEm)} <small>${hora(i2.respondidoEm)}</small></td>
          <td class="num">${i2.feitoEm ? fe`${dia(i2.feitoEm)} <small>${hora(i2.feitoEm)}</small>` : "\u2014"}</td>
          <td class="obs">${i2.obs || ""}</td>
        </tr>`)}
      </tbody>`)}
    </table></div>`}
  </div>`;
  }
  function Escritorio({ tela, ir }) {
    const s2 = useStore();
    const listas = Y(() => ({
      espera: s2.itens.filter((i2) => (i2.status === "pendente" || i2.status === "naosei") && !faltaFoto(i2)),
      semfoto: s2.itens.filter((i2) => i2.status === "respondido" && faltaFoto(i2)),
      pend: s2.itens.filter((i2) => pendencia(i2) && i2.status !== "rascunho")
    }), [s2.itens]);
    const cab = {
      espera: ["Esperando c\xF3digo", "Abra uma refer\xEAncia, confira as fotos e digite o c\xF3digo."],
      semfoto: ["Faltam s\xF3 as fotos", "O c\xF3digo j\xE1 foi informado. S\xF3 aviso: as fotos s\xE3o confirmadas no painel."],
      pend: ["Pend\xEAncias", "Tudo o que est\xE1 parado sem c\xF3digo, separado pelo que falta."],
      hist: ["Hist\xF3rico", "S\xF3 os produtos que j\xE1 foram feitos e publicados. Aqui nada \xE9 alterado."]
    }[tela];
    return fe`<div class="tela" key=${tela}>
    <header class="tela-cab"><h1>${cab[0]}</h1><p>${cab[1]}</p></header>
    ${tela === "hist" ? fe`<${Historico}/>` : fe`<${Bancada} key=${tela} modo=${tela} ir=${ir} lista=${listas[tela]} vazio=${{
      espera: { titulo: "Fila zerada", texto: "" },
      semfoto: { titulo: "Nenhuma refer\xEAncia com c\xF3digo e sem foto", texto: "Quando um produto j\xE1 respondido for marcado com falta de foto, ele aparece aqui.", escolha: "Escolha uma refer\xEAncia" },
      pend: { titulo: "Nenhuma pend\xEAncia", texto: "N\xE3o h\xE1 refer\xEAncia parada sem foto ou sem c\xF3digo.", escolha: "Escolha uma pend\xEAncia" }
    }[tela]}/>`}
  </div>`;
  }

  // entrega/CodigoDasFotos/src/imprimir.js
  var esc = (s2) => String(s2 ?? "").replace(/[&<>"]/g, (c2) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c2]);
  var mini = (i2) => i2.fotos && i2.fotos[0] ? `<img class="mini" src="${esc(i2.fotos[0])}">` : '<span class="mini sem-mini"></span>';
  var cods = (i2) => (i2.codigo ? `<span class="cod">${esc(i2.codigo)}</span>` : "") + (i2.codigo2 ? ` <span class="cod cod2">brilhante ${esc(i2.codigo2)}</span>` : "");
  var ROT = { observacao: "Com observa\xE7\xE3o", rascunho: "Rascunho", pendente: "Aguardando c\xF3digo", naosei: "C\xF3digo n\xE3o encontrado", respondido: "C\xF3digo recebido", feito: "No site" };
  var CSS = `
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font:13px/1.45 system-ui,"Segoe UI",Arial,sans-serif;color:#14161c;margin:0;padding:28px 32px}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #14161c;padding-bottom:10px;margin-bottom:18px}
h1{font-size:22px;margin:0;letter-spacing:-.02em}header p{margin:0;color:#5b6170;font-size:12px;text-align:right}
h2{font-size:13px;margin:20px 0 6px;padding:5px 9px;background:#14161c;color:#fff;display:inline-block;border-radius:4px;break-after:avoid}
table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:6px 8px;border-bottom:1px solid #dfe2e8;vertical-align:top}
th{font-size:11px;color:#5b6170;font-weight:600}tr{break-inside:avoid}.cod2{background:linear-gradient(110deg,#e9c46a,#fff3c4 45%,#d4a017)}.cod{font-weight:800;font-size:15px;background:#ffd23f;padding:1px 8px;border-radius:3px;display:inline-block}
.falta{font-weight:700;font-size:14px;background:#fff4c7;border-left:4px solid #ff6a1a}
.mini{width:54px;height:54px;object-fit:cover;border-radius:6px;display:block;background:#eef0f4;border:1px solid #dfe2e8}td.f{width:66px;padding-right:4px}td{vertical-align:middle}
.logo{font:italic 900 19px/1 'Arial Black',Arial,sans-serif;letter-spacing:-.03em;color:#111}.logo i{color:#e0161b}
.obs-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;margin-bottom:10px}
.obs-item{border:1.5px solid #cfd4dd;border-radius:14px;overflow:hidden;break-inside:avoid;background:#fff;display:flex;flex-direction:column}
.obs-item img,.obs-sem{width:100%;aspect-ratio:4/3;object-fit:contain;background:#eef0f4;display:block}
.obs-sem{display:grid;place-items:center;color:#858b9b;font-weight:600}
.obs-txt{padding:12px 14px 14px;display:flex;flex-direction:column;gap:4px}
.obs-txt small{color:#5b6170;font-size:13px;font-weight:700;letter-spacing:.03em}
.obs-txt>b{font-size:26px;line-height:1.1;letter-spacing:-.02em}
.obs-cod{margin:2px 0 0}.obs-cod .cod{font-size:17px}
.obs-marca{align-self:flex-start;background:#14161c;color:#fff;font-size:12.5px;font-weight:700;letter-spacing:.04em;padding:3px 9px;border-radius:5px;margin-bottom:4px}
.obs-falta{display:flex;align-items:center;gap:11px;margin-top:8px;padding:10px 12px 10px 10px;border-radius:12px;background:#fff4c7;border-left:6px solid #ff6a1a;font-size:17px;font-weight:700;line-height:1.3}
.obs-falta i{width:38px;height:38px;border-radius:50%;background:#ff6a1a;color:#14161c;display:grid;place-items:center;flex:none}
.obs-falta span{display:block;font-size:11.5px;font-weight:700;color:#9a4a10;letter-spacing:.04em;text-transform:uppercase;margin-bottom:2px}
.obs-sit{font-weight:500!important;letter-spacing:0!important;margin-top:6px}
@media screen and (max-width:640px){body{padding:66px 14px 24px!important}header{flex-direction:column;align-items:flex-start;gap:8px}header p{text-align:left}h1{font-size:21px}.obs-grade{grid-template-columns:1fr}.obs-txt>b{font-size:28px}.obs-falta{font-size:18px}.botao{left:14px;right:14px;top:12px;text-align:center}table{font-size:12px}td,th{padding:5px 4px}}
@media print{.obs-grade{grid-template-columns:1fr 1fr;gap:12px}.obs-item img,.obs-sem{aspect-ratio:3/2}}
.grade{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;break-after:page}.grade:last-child{break-after:auto}
.item{border:1px solid #dfe2e8;border-radius:8px;overflow:hidden;break-inside:avoid}.item img,.item .sem{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#eef0f4}
.item div.t{padding:8px 10px}.item b{font-size:15px}.item small{display:block;color:#5b6170}
.botao{position:fixed;right:20px;top:16px;font:600 13px system-ui;padding:9px 16px;border:0;border-radius:99px;background:#2140ff;color:#fff;cursor:pointer}
@media screen{body{padding-top:70px}}@media print{.botao{display:none}body{padding:0}@page{margin:14mm}}`;
  function abrir(titulo, sub, corpo) {
    const w2 = window.open("", "_blank");
    if (!w2) return false;
    w2.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(titulo)}</title><style>${CSS}</style></head><body>
    <button class="botao" onclick="print()">Imprimir ou salvar em PDF</button>
    <header><h1>${esc(titulo)}</h1><p><span class="logo"><b>Cal\xE7ados</b> <i>24h</i></span><br>${esc(sub)} \xB7 gerado em ${dia(Date.now())} \xE0s ${hora(Date.now())}</p></header>${corpo}</body></html>`);
    w2.document.close();
    return true;
  }
  function listaPendentes(itens, filtro) {
    const corpo = porMarca(itens).map((g2) => `<h2>${esc(g2.marca)} \xB7 ${g2.itens.length}</h2><table><tr><th></th><th>Refer\xEAncia</th><th>Situa\xE7\xE3o</th><th>Fotos</th><th>C\xF3digo</th><th>Observa\xE7\xE3o</th></tr>${g2.itens.map((i2) => `<tr><td class="f">${mini(i2)}</td><td><b>${esc(i2.ref)}</b></td><td>${ROT[i2.status]}</td><td>${esc(rotuloMotivo(i2.motivoFoto || JA_TENHO))}</td><td>${temCod(i2) ? cods(i2) : "Falta c\xF3digo"}</td><td>${esc(i2.nota || i2.notaPainel || "")}</td></tr>`).join("")}</table>`).join("");
    return abrir("Lista de fotos pendentes", `${itens.length} refer\xEAncias${filtro ? " \xB7 " + filtro : ""}`, corpo || "<p>Nenhuma refer\xEAncia neste filtro.</p>");
  }
  function relatorioCores(itens) {
    const sit = (i2) => i2.status === "feito" ? "No site desde " + dia(i2.feitoEm || i2.respondidoEm) : i2.status === "observacao" ? "Aguardando o que falta" : "Ainda n\xE3o publicado";
    const gota = '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3c2.8 3.2 4.8 5.6 4.8 8a4.8 4.8 0 0 1-9.6 0c0-2.4 2-4.8 4.8-8Z"/></svg>';
    const corpo = `<div class="obs-grade">${porMarca(itens).flatMap((g2) => g2.itens).map((i2) => `<div class="obs-item">
      ${i2.fotos && i2.fotos[0] ? `<img src="${esc(i2.fotos[0])}" alt="">` : '<div class="obs-sem">sem foto</div>'}
      <div class="obs-txt"><span class="obs-marca">${esc(i2.marca)}</span><b>${esc(i2.ref)}</b>${cods(i2) ? `<p class="obs-cod">${cods(i2)}</p>` : ""}
        <div class="obs-falta"><i>${gota}</i><div><span>Falta</span>${esc(i2.faltaCor || "")}</div></div><small class="obs-sit">${esc(sit(i2))}</small></div>
    </div>`).join("")}</div>`;
    return abrir("O que falta nos produtos", `${itens.length} ${itens.length === 1 ? "produto" : "produtos"} com observa\xE7\xE3o`, corpo || "<p>Nenhum produto com observa\xE7\xE3o.</p>");
  }
  function relatorioCodigos(itens, titulo = "C\xF3digos preenchidos") {
    const corpo = porMarca(itens).map((g2) => `<h2>${esc(g2.marca)} \xB7 ${g2.itens.length}</h2><table><tr><th></th><th>Refer\xEAncia</th><th>C\xF3digo</th><th>C\xF3digo recebido</th><th>No site</th><th>Observa\xE7\xE3o</th></tr>${g2.itens.map((i2) => `<tr><td class="f">${mini(i2)}</td><td><b>${esc(i2.ref)}</b></td><td>${cods(i2) || "\u2014"}</td><td>${dia(i2.respondidoEm)}</td><td>${i2.feitoEm ? dia(i2.feitoEm) + " " + hora(i2.feitoEm) : "\u2014"}</td><td>${esc(i2.obs || "")}</td></tr>`).join("")}</table>`).join("");
    return abrir(titulo, `${itens.length} refer\xEAncias`, corpo || "<p>Nada para listar.</p>");
  }
  function catalogo(itens, titulo = "Cat\xE1logo com fotos") {
    const cartoes = itens.map((i2) => `<div class="item">${i2.fotos && i2.fotos[0] ? `<img src="${esc(i2.fotos[0])}">` : '<div class="sem"></div>'}<div class="t"><small>${esc(i2.marca)}</small><b>${esc(i2.ref)}</b> ${cods(i2)}<small>${faltaFoto(i2) ? esc(rotuloMotivo(i2.motivoFoto)) : ROT[i2.status]}</small></div></div>`);
    let corpo = "";
    for (let k2 = 0; k2 < cartoes.length; k2 += 12) corpo += `<div class="grade">${cartoes.slice(k2, k2 + 12).join("")}</div>`;
    return abrir(titulo, `${itens.length} refer\xEAncias \xB7 12 por p\xE1gina`, corpo || "<p>Nada para listar.</p>");
  }

  // entrega/CodigoDasFotos/src/painel.js
  var ROT2 = { rascunho: "Rascunho", pendente: "Aguardando c\xF3digo", naosei: "C\xF3digo n\xE3o encontrado" };
  var TOM = { rascunho: "neutro", pendente: "azul", naosei: "alerta" };
  var popup = (ok) => {
    if (!ok) ui.aviso("O navegador bloqueou a nova aba. Libere os pop-ups deste site para gerar o relat\xF3rio.", "erro");
  };
  function concluir(i2, extra = {}) {
    const antes = { status: i2.status, feitoEm: i2.feitoEm || null, enviadoSite: !!i2.enviadoSite, enviadoAtacado: !!i2.enviadoAtacado, visto: i2.visto };
    store.mudar(i2.id, { status: "feito", feitoEm: Date.now(), visto: true, ...extra });
    ui.aviso(`${i2.marca} ${i2.ref} foi para o hist\xF3rico`, "ok", { rotulo: "Desfazer", fn: () => store.mudar(i2.id, antes) });
  }
  async function marcarSite(i2, ligado) {
    if (!ligado) return store.mudar(i2.id, { enviadoSite: false });
    if (i2.enviadoAtacado) return concluir(i2, { enviadoSite: true });
    const r2 = await ui.perguntar({ titulo: "Foi para o Atacado tamb\xE9m?", texto: `${i2.marca} \xB7 ${i2.ref} \u2014 marcado como enviado ao site.`, confirmar: "Sim, os dois", extra: { rotulo: "Ainda n\xE3o", valor: "nao" } });
    if (r2 === true) concluir(i2, { enviadoSite: true, enviadoAtacado: true });
    else if (r2 === "nao") {
      store.mudar(i2.id, { enviadoSite: true, visto: true });
      ui.aviso("Lembrete criado: falta enviar ao Atacado.", "info");
    }
  }
  function marcarAtacado(i2, ligado) {
    if (ligado) return concluir(i2, { enviadoSite: true, enviadoAtacado: true });
    store.mudar(i2.id, { enviadoAtacado: false });
  }
  async function marcarCores(i2) {
    const r2 = await ui.perguntar({
      titulo: "O que falta neste produto?",
      texto: `${i2.marca} \xB7 ${i2.ref} \u2014 fica separado em \u201CCom observa\xE7\xE3o\u201D${i2.status === "feito" ? "" : " e continua aqui para voc\xEA fazer"}.`,
      confirmar: "Salvar observa\xE7\xE3o",
      campos: [{ nome: "falta", rotulo: "O que falta (cores, fotos de uma cor, outra coisa)", valor: i2.faltaCor || "", dica: "Ex.: faltam as fotos da cor caramelo e da preta" }]
    });
    if (!r2) return;
    const txt = (r2.falta || "").trim();
    if (!txt) return ui.aviso("Escreva o que falta para o produto ficar separado.", "erro");
    store.mudar(i2.id, { faltaCor: txt, faltaCorEm: i2.faltaCorEm || Date.now() });
    ui.aviso("Guardado em \u201CCom observa\xE7\xE3o\u201D");
  }
  async function restaurar(i2) {
    if (await ui.perguntar({ titulo: `Restaurar ${i2.marca} ${i2.ref}?`, texto: "Ela sai do hist\xF3rico e volta para C\xF3digos recebidos.", confirmar: "Restaurar" })) {
      store.mudar(i2.id, { status: "respondido", feitoEm: null, enviadoSite: false, enviadoAtacado: false, visto: false });
      ui.aviso("Restaurada para C\xF3digos recebidos");
    }
  }
  async function excluir(itens, texto) {
    if (!itens.length) return false;
    const um = itens.length === 1;
    if (!await ui.perguntar({ titulo: um ? `Excluir ${itens[0].marca} ${itens[0].ref}?` : `Excluir ${itens.length} refer\xEAncias?`, texto: texto || "Isso apaga o cadastro e n\xE3o pode ser desfeito.", confirmar: "Excluir", perigo: true })) return false;
    store.apagar(itens.map((i2) => i2.id));
    ui.aviso(um ? "Refer\xEAncia exclu\xEDda" : `${itens.length} refer\xEAncias exclu\xEDdas`);
    return true;
  }
  async function editar(i2) {
    const r2 = await ui.perguntar({ titulo: "Editar refer\xEAncia", confirmar: "Salvar altera\xE7\xF5es", campos: [
      { nome: "marca", rotulo: "Marca", valor: i2.marca },
      { nome: "ref", rotulo: "Refer\xEAncia", valor: i2.ref },
      { nome: "valor", rotulo: "Valor no Bling (separe com ; se houver mais de um)", valor: (i2.valores || []).join("; ") },
      { nome: "nota", rotulo: "Observa\xE7\xE3o", valor: i2.nota || "" }
    ] });
    if (!r2) return;
    if (!r2.marca.trim() || !r2.ref.trim()) return ui.aviso("Marca e refer\xEAncia n\xE3o podem ficar vazias.", "erro");
    store.mudar(i2.id, { marca: r2.marca.trim().toUpperCase(), ref: r2.ref.trim(), valores: r2.valor.split(";").map((v2) => v2.trim()).filter(Boolean), nota: r2.nota.trim() });
    ui.aviso("Altera\xE7\xF5es salvas");
  }
  async function corrigirCodigo(i2) {
    const r2 = await ui.perguntar({ titulo: "Corrigir o c\xF3digo", texto: `${i2.marca} \xB7 ${i2.ref}`, confirmar: "Salvar c\xF3digo", campos: [{ nome: "codigo", rotulo: "C\xF3digo das cores comuns", valor: i2.codigo, grande: true }, { nome: "codigo2", rotulo: "C\xF3digo do brilhante: dourado, prata, verniz (se tiver)", valor: i2.codigo2 || "", grande: true, brilho: true }] });
    if (r2 && (r2.codigo.trim() || r2.codigo2.trim())) {
      store.mudar(i2.id, { codigo: r2.codigo.trim(), codigo2: r2.codigo2.trim() });
      ui.aviso("C\xF3digo corrigido");
    }
  }
  async function baixarFotos(i2) {
    let k2 = 0;
    for (const f2 of i2.fotos || []) {
      try {
        const b2 = await (await fetch(f2)).blob(), a2 = document.createElement("a");
        a2.href = URL.createObjectURL(b2);
        a2.download = `${i2.marca}-${i2.ref}-${++k2}.${b2.type.includes("svg") ? "svg" : "jpg"}`.replace(/\s+/g, "_");
        a2.click();
        setTimeout(() => URL.revokeObjectURL(a2.href), 3e3);
      } catch {
        window.open(f2, "_blank");
      }
    }
    ui.aviso(k2 ? `${k2} ${k2 === 1 ? "foto baixada" : "fotos baixadas"}` : "Esta refer\xEAncia n\xE3o tem fotos", k2 ? "ok" : "info");
  }
  async function juntarFotos(i2, arquivos) {
    const novas = await store.lerFotos(arquivos);
    if (novas.length) {
      store.mudar(i2.id, (x2) => ({ fotos: [...x2.fotos || [], ...novas] }));
      ui.aviso(`${novas.length} ${novas.length === 1 ? "foto adicionada" : "fotos adicionadas"} em ${i2.ref}`);
    }
  }
  function Miniatura({ item, editavel }) {
    const [sobre, setSobre] = G(false);
    const arq = Q(null);
    return fe`<div class=${cx("mini", sobre && "mini-solta")}
    onDragOver=${(e2) => {
      if (editavel) {
        e2.preventDefault();
        setSobre(true);
      }
    }} onDragLeave=${() => setSobre(false)}
    onDrop=${(e2) => {
      if (!editavel) return;
      e2.preventDefault();
      setSobre(false);
      juntarFotos(item, e2.dataTransfer.files);
    }}>
    <${Foto} src=${item.fotos && item.fotos[0]} onClick=${() => item.fotos && item.fotos.length ? ui.ampliar(item.fotos, 0, `${item.marca} ${item.ref}`) : editavel && arq.current.click()}/>
    ${(item.fotos || []).length > 1 && fe`<span class="mini-qt">${item.fotos.length}</span>`}
    ${editavel && fe`<button class="mini-mais" onClick=${() => arq.current.click()} aria-label="Adicionar fotos" title="Adicionar fotos"><${Ico} n="mais" s=${14} w=${2.2}/></button>
      <input type="file" accept="image/*" multiple hidden ref=${arq} onChange=${(e2) => {
      juntarFotos(item, e2.target.files);
      e2.target.value = "";
    }}/>`}
  </div>`;
  }
  var Trilha = ({ item }) => {
    const passo = { rascunho: 0, pendente: 1, naosei: 1, respondido: 2, feito: 3 }[item.status];
    return fe`<ol class=${cx("trilha", item.status === "naosei" && "trilha-alerta")} style=${`--p:${passo / 3}`}>
    ${["Cadastrado", "Aguardando c\xF3digo", "C\xF3digo recebido", "No site"].map((t2, k2) => fe`<li class=${k2 < passo ? "feito" : k2 === passo ? "atual" : ""}><i></i><span>${t2}</span></li>`)}</ol>`;
  };
  var SelMotivo = ({ item }) => fe`<select class=${cx("sel sel-p", faltaFoto(item) && "sel-alerta")} value=${item.motivoFoto || JA_TENHO} aria-label="Situação das fotos"
  onChange=${(e2) => store.mudar(item.id, { motivoFoto: e2.target.value === JA_TENHO ? "" : e2.target.value, fotosEnviadas: false, conferidoNaoRecebido: false })}>${MOTIVOS.map((m2) => fe`<option value=${m2} selected=${m2 === (item.motivoFoto || JA_TENHO)}>${rotuloMotivo(m2)}</option>`)}</select>`;
  function Nota({ item, campo, dica }) {
    const [v2, setV] = G(item[campo] || "");
    J(() => setV(item[campo] || ""), [item.id, item[campo]]);
    return fe`<input class="entrada entrada-p" placeholder=${dica} value=${v2} onInput=${(e2) => setV(e2.target.value)} onBlur=${() => v2 !== (item[campo] || "") && store.mudar(item.id, { [campo]: v2 })} onKeyDown=${(e2) => e2.key === "Enter" && e2.target.blur()}/>`;
  }
  var Recados = ({ item }) => item.nota || item.obs ? fe`<div class="recados">
  ${item.nota && fe`<div class="recado-linha recado-meu"><b>Você escreveu</b><p>${item.nota}</p></div>`}
  ${item.obs && fe`<div class="recado-linha recado-dele"><b>Resposta de quem enviou o código</b><p>${item.obs}</p></div>`}
</div>` : null;
  var Caixa = ({ ligado, aoMudar, children }) => fe`<label class=${cx("caixa", ligado && "on")}><input type="checkbox" checked=${!!ligado} onChange=${(e2) => aoMudar(e2.target.checked)}/><i><${Ico} n="check" s=${13} w=${2.6}/></i>${children}</label>`;
  var CopiaRef = ({ item }) => fe`<button class="ref-copia" title="Copiar referência" onClick=${async () => {
    await copiar(item.ref);
    ui.aviso("Refer\xEAncia copiada");
  }}><b>${item.ref}</b><${Ico} n="copiar" s=${14}/></button>`;
  var Cab = ({ titulo, texto, children }) => fe`<header class="tela-cab"><div><h1>${titulo}</h1>${texto && fe`<p>${texto}</p>`}</div>${children && fe`<div class="tela-acoes">${children}</div>`}</header>`;
  var Busca = ({ q: q2, setQ, dica = "Buscar marca, refer\xEAncia ou c\xF3digo" }) => fe`<div class="busca"><${Ico} n="busca" s=${16}/><input data-busca placeholder=${dica} value=${q2} onInput=${(e2) => setQ(e2.target.value)}/><kbd>/</kbd></div>`;
  function Login() {
    const s2 = useStore();
    const [u2, setU] = G(""), [p2, setP] = G(""), [erro, setErro] = G(""), [indo, setIndo] = G(false);
    const primeiro = s2.modo === "local" && !s2.usuarios.length;
    const entrar = async (e2) => {
      e2.preventDefault();
      setIndo(true);
      const r2 = await s2.entrar(u2, p2);
      setIndo(false);
      setErro(r2);
    };
    return fe`<div class="login">
    <div class="login-arte" aria-hidden="true"><div class="login-etq e1">7232.102</div><div class="login-etq e2">48321</div><div class="login-etq e3">8575.106</div><div class="login-etq e4">48395</div></div>
    <form class=${cx("login-cartao", erro && "treme")} onSubmit=${entrar} key=${erro}>
      <span class="login-ico"><${Ico} n="loja" s=${22}/></span>
      <h1><${Letras} t=${primeiro ? "Crie o primeiro acesso" : "Meu painel"}/></h1>
      <p>${primeiro ? "Este navegador ainda n\xE3o tem acessos. Escolha um usu\xE1rio e uma senha para come\xE7ar." : "Entre para cadastrar produtos, receber os c\xF3digos e publicar no site."}</p>
      <label class="campo"><span>Usuário</span><input class="entrada" value=${u2} autocomplete="username" autocapitalize="none" autofocus onInput=${(e2) => setU(e2.target.value)}/></label>
      <label class="campo"><span>Senha</span><input class="entrada" type="password" value=${p2} autocomplete="current-password" onInput=${(e2) => setP(e2.target.value)}/></label>
      ${erro && fe`<p class="erro"><${Ico} n="alerta" s=${15}/> ${erro}</p>`}
      <button class="bt bt-cheio bt-grande bt-largo" data-ima disabled=${indo || !u2 || !p2}>${indo ? "Entrando\u2026" : primeiro ? "Criar acesso e entrar" : "Entrar"}</button>
      ${s2.modo === "demo" && fe`<small>Na demonstração qualquer usuário e senha funcionam.</small>`}
    </form></div>`;
  }
  function Novo({ ir }) {
    const s2 = useStore();
    const [fotos, setFotos] = G([]), [marca, setMarca] = G(""), [ref, setRef] = G(""), [motivo, setMotivo] = G(JA_TENHO);
    const [valores, setValores] = G([""]), [nota, setNota] = G(""), [sobre, setSobre] = G(false), [lendo, setLendo] = G(false);
    const [colar, setColar] = G(false), [txt, setTxt] = G("");
    const arq = Q(null), campoMarca = Q(null);
    const marcas = Y(() => [...new Set(s2.itens.map((i2) => i2.marca))].sort(), [s2.itens]);
    const rascunhos = s2.itens.filter((i2) => i2.status === "rascunho");
    const lidas = Y(() => lerLista(txt), [txt]);
    const receber = async (arquivos) => {
      setLendo(true);
      const n2 = await s2.lerFotos(arquivos);
      setFotos((f2) => [...f2, ...n2]);
      setLendo(false);
    };
    const adicionar = async (e2) => {
      e2.preventDefault();
      if (!marca.trim() || !ref.trim()) return ui.aviso("Preencha a marca e a refer\xEAncia.", "erro");
      const igual = s2.itens.find((i2) => i2.marca === marca.trim().toUpperCase() && i2.ref === ref.trim());
      if (igual && !await ui.perguntar({ titulo: "Essa refer\xEAncia j\xE1 existe", texto: `${igual.marca} ${igual.ref} j\xE1 est\xE1 cadastrada (${igual.status === "feito" ? "no hist\xF3rico" : "na fila"}). Adicionar mesmo assim?`, confirmar: "Adicionar mesmo assim" })) return;
      s2.adicionar([{ marca, ref, nota: nota.trim(), motivoFoto: motivo === JA_TENHO ? "" : motivo, valores: valores.map((v2) => v2.trim()).filter(Boolean), fotos, status: "rascunho", origem: "avulso" }]);
      ui.aviso(`${marca.toUpperCase()} ${ref} adicionada como rascunho`);
      setFotos([]);
      setRef("");
      setValores([""]);
      setNota("");
      setMotivo(JA_TENHO);
      campoMarca.current?.focus();
    };
    const importar = async () => {
      const chave = (i2) => (i2.marca + "|" + i2.ref).toUpperCase();
      const naFila = new Set(s2.itens.filter((i2) => i2.status !== "feito").map(chave)), noHist = new Set(s2.itens.filter((i2) => i2.status === "feito").map(chave));
      const unicas = [...new Map(lidas.map((p2) => [chave(p2), p2])).values()];
      const novas = unicas.filter((p2) => !naFila.has(chave(p2)) && !noHist.has(chave(p2))), repetidas = unicas.filter((p2) => !naFila.has(chave(p2)) && noHist.has(chave(p2)));
      let entrar = novas;
      if (repetidas.length && await ui.perguntar({ titulo: `${repetidas.length} ${repetidas.length === 1 ? "refer\xEAncia j\xE1 est\xE1" : "refer\xEAncias j\xE1 est\xE3o"} no hist\xF3rico`, texto: repetidas.slice(0, 8).map((p2) => `${p2.marca} ${p2.ref}`).join(", ") + (repetidas.length > 8 ? "\u2026" : "") + ". Cadastrar de novo?", confirmar: "Cadastrar de novo", cancelar: "Pular essas" })) entrar = [...novas, ...repetidas];
      if (!entrar.length) return ui.aviso("Nada novo nessa lista: tudo j\xE1 est\xE1 na fila.", "info");
      s2.adicionar(entrar.map((p2) => ({ ...p2, status: "rascunho", origem: "lista" })));
      ui.aviso(`${entrar.length} ${entrar.length === 1 ? "refer\xEAncia adicionada" : "refer\xEAncias adicionadas"} como rascunho`);
      setTxt("");
      setColar(false);
    };
    const enviarTodos = () => {
      s2.mudarVarios(rascunhos.map((i2) => i2.id), { status: "pendente", enviadoEm: Date.now() });
      ui.aviso(`${rascunhos.length} ${rascunhos.length === 1 ? "refer\xEAncia enviada" : "refer\xEAncias enviadas"} para preencher`);
    };
    return fe`<div class="tela"><${Cab} titulo="Novo produto" texto="Cadastre aqui. O produto só aparece para preencher o código depois que você enviar."/>
    <div class="novo">
      <form class="novo-form" onSubmit=${adicionar}>
        <div class=${cx("solta", sobre && "solta-on", fotos.length && "solta-cheia")} onClick=${() => arq.current.click()} role="button" tabindex="0" onKeyDown=${(e2) => e2.key === "Enter" && arq.current.click()}
          onDragOver=${(e2) => {
      e2.preventDefault();
      setSobre(true);
    }} onDragLeave=${() => setSobre(false)} onDrop=${(e2) => {
      e2.preventDefault();
      setSobre(false);
      receber(e2.dataTransfer.files);
    }}>
          <input type="file" accept="image/*" multiple hidden ref=${arq} onChange=${(e2) => {
      receber(e2.target.files);
      e2.target.value = "";
    }}/>
          ${fotos.length ? fe`<div class="solta-fotos">${fotos.map((f2, k2) => fe`<div class="solta-foto" key=${f2.slice(-24) + k2} style=${`--k:${k2}`}><img src=${f2} alt=""/><button type="button" aria-label="Tirar foto" onClick=${(e2) => {
      e2.stopPropagation();
      setFotos(fotos.filter((_2, x2) => x2 !== k2));
    }}><${Ico} n="x" s=${13} w=${2.4}/></button></div>`)}<span class="solta-mais"><${Ico} n="mais"/></span></div>` : fe`<div class="solta-txt"><span class="solta-ico"><${Ico} n="foto" s=${26}/></span><b>${lendo ? "Preparando as fotos\u2026" : "Arraste as fotos para c\xE1"}</b><span>ou clique para escolher. Elas são reduzidas para no máximo 1000 px.</span></div>`}
        </div>
        <div class="novo-campos">
          <label class="campo"><span>Marca</span><input class="entrada" list="marcas" ref=${campoMarca} value=${marca} placeholder="Ex.: MODARE" onInput=${(e2) => setMarca(e2.target.value)}/><datalist id="marcas">${marcas.map((m2) => fe`<option value=${m2}/>`)}</datalist></label>
          <label class="campo"><span>Referência</span><input class="entrada" value=${ref} placeholder="Ex.: 7232.102" onInput=${(e2) => setRef(e2.target.value)}/></label>
          <label class="campo"><span>Situação das fotos</span><select class="sel" value=${motivo} onChange=${(e2) => setMotivo(e2.target.value)}>${MOTIVOS.slice().reverse().map((m2) => fe`<option value=${m2} selected=${m2 === motivo}>${rotuloMotivo(m2)}</option>`)}</select></label>
          <div class="campo"><span>Valor no Bling</span><div class="valores">${valores.map((v2, k2) => fe`<input class="entrada" inputmode="decimal" placeholder="0,00" value=${v2} onInput=${(e2) => setValores(valores.map((x2, y2) => y2 === k2 ? e2.target.value : x2))}/>`)}
            <button type="button" class="bt-ico" title="Adicionar outro valor" onClick=${() => setValores([...valores, ""])}><${Ico} n="mais"/></button></div></div>
          <label class="campo campo-largo"><span>Observação (se tiver alguma dúvida)</span><input class="entrada" value=${nota} placeholder="Opcional" onInput=${(e2) => setNota(e2.target.value)}/></label>
        </div>
        ${motivo !== JA_TENHO && fe`<div class="falta falta-novo" role="note"><div class="falta-cab"><span class="falta-ico"><${Ico} n="foto" s=${20} w=${2}/></span><div><b>Este produto vai com aviso de fotos faltando</b>
          <p>${nota.trim() ? "Quem preencher o c\xF3digo ver\xE1 a sua observa\xE7\xE3o em destaque." : "Escreva na observa\xE7\xE3o o que falta, para a pessoa saber."}</p></div></div></div>`}
        <div class="novo-pe">
          <button type="button" class="bt bt-liso" onClick=${() => setColar(!colar)}><${Ico} n="lista"/> Colar lista de texto</button>
          <button class="bt bt-cheio bt-grande" data-ima><${Ico} n="mais"/> Adicionar à lista</button>
        </div>
        ${colar && fe`<div class="colar">
          <textarea class="entrada" rows="8" value=${txt} onInput=${(e2) => setTxt(e2.target.value)} placeholder=${"Fotos iniciadas em 01/12/26\nMODARE\n7232.102 \u2014 Falta c\xF3digo das fotos.\n7178.129 \u2014 Falta c\xF3digo das fotos. Observa\xE7\xE3o: cor caramelo\nBEIRA RIO\n8575.106 \u2014 Falta c\xF3digo das fotos."}></textarea>
          <div class="colar-pe"><span>${lidas.length ? fe`<b><${Rola} v=${lidas.length}/></b> ${lidas.length === 1 ? "refer\xEAncia reconhecida" : "refer\xEAncias reconhecidas"} em ${new Set(lidas.map((l2) => l2.marca)).size} ${new Set(lidas.map((l2) => l2.marca)).size === 1 ? "marca" : "marcas"}` : "Cole a lista com data, marcas e refer\xEAncias."}</span>
            <button type="button" class="bt bt-contorno" disabled=${!lidas.length} onClick=${importar}>Adicionar da lista</button></div>
        </div>`}
      </form>
      <aside class="rascunhos">
        <h2>Rascunhos <span class="fila-qt"><${Rola} v=${rascunhos.length}/></span></h2>
        ${!rascunhos.length ? fe`<p class="rascunhos-nada">O que você adicionar fica aqui até ser enviado para preencher.</p>` : fe`
          <ul>${rascunhos.slice().reverse().map((i2) => fe`<li key=${i2.id}><${Foto} src=${i2.fotos && i2.fotos[0]}/><span><b>${i2.ref}</b><small>${i2.marca}</small></span>
            <button class="bt-ico" aria-label="Excluir rascunho" onClick=${() => excluir([i2])}><${Ico} n="lixo" s=${16}/></button></li>`)}</ul>
          <button class="bt bt-cheio bt-largo" onClick=${enviarTodos}><${Ico} n="enviar"/> Enviar para preencher</button>
          <button class="bt bt-liso bt-largo bt-p" onClick=${() => ir("espera")}>Ver na fila</button>`}
      </aside>
    </div></div>`;
  }
  function Espera() {
    const s2 = useStore();
    const [q2, setQ] = G(ui.buscaInicial || ""), [filtro, setFiltro] = G(""), [marcados, setMarcados] = G(/* @__PURE__ */ new Set());
    const base = s2.itens.filter((i2) => ["rascunho", "pendente", "naosei"].includes(i2.status) && !faltaFoto(i2));
    const lista = base.filter((i2) => bate(i2, q2) && (!filtro || i2.status === filtro)).sort((a2, b2) => (a2.cadastradoEm || 0) - (b2.cadastradoEm || 0));
    const rascunhos = base.filter((i2) => i2.status === "rascunho");
    const alternar = (id) => {
      const n2 = new Set(marcados);
      n2.has(id) ? n2.delete(id) : n2.add(id);
      setMarcados(n2);
    };
    const escolhidos = lista.filter((i2) => marcados.has(i2.id));
    return fe`<div class="tela"><${Cab} titulo="Esperando código" texto="Produtos que ainda falta a pessoa preencher o código, e os rascunhos que você não enviou.">
      <button class="bt bt-contorno" onClick=${() => popup(listaPendentes(lista, filtro ? ROT2[filtro] : ""))}><${Ico} n="imprimir"/> Lista de fotos pendentes</button></${Cab}>
    ${rascunhos.length > 0 && fe`<div class="chamada"><div><b><${Rola} v=${rascunhos.length}/> ${rascunhos.length === 1 ? "rascunho" : "rascunhos"}</b><span>${rascunhos.length === 1 ? "Essa refer\xEAncia ainda n\xE3o aparece" : "Essas refer\xEAncias ainda n\xE3o aparecem"} para preencher o código.</span></div>
      <button class="bt bt-cheio" data-ima onClick=${() => {
      s2.mudarVarios(rascunhos.map((i2) => i2.id), { status: "pendente", enviadoEm: Date.now() });
      ui.aviso(`${rascunhos.length} ${rascunhos.length === 1 ? "refer\xEAncia enviada" : "refer\xEAncias enviadas"} para preencher`);
    }}><${Ico} n="enviar"/> Enviar para preencher</button></div>`}
    <div class="barra"><${Busca} q=${q2} setQ=${setQ}/>
      <div class="segmento">${[["", "Tudo"], ["rascunho", "Rascunho"], ["pendente", "Aguardando c\xF3digo"]].map(([v2, r2]) => fe`<button class=${filtro === v2 ? "on" : ""} onClick=${() => setFiltro(v2)}>${r2}</button>`)}</div>
      ${escolhidos.length > 0 && fe`<button class="bt bt-perigo" onClick=${async () => await excluir(escolhidos) && setMarcados(/* @__PURE__ */ new Set())}><${Ico} n="lixo"/> Apagar ${escolhidos.length}</button>`}
    </div>
    ${!base.length ? fe`<${Carrossel} titulo="Nenhuma referência esperando código" texto="Cadastre um produto em “Novo produto” quando chegarem fotos novas."/>` : !lista.length ? fe`<${Vazio} icone="relogio" titulo="Nada neste filtro" texto="Mude a busca ou o filtro."/>` : porMarca(lista).map((g2) => fe`<section class="grupo" key=${g2.marca}><h2 class="grupo-nome">${g2.marca}<span class="fila-qt">${g2.itens.length}</span></h2>
        ${g2.itens.map((i2, k2) => fe`<article class=${cx("cartao", marcados.has(i2.id) && "cartao-marcado")} key=${i2.id} style=${`--k:${Math.min(k2, 10)}`}>
          <${Caixa} ligado=${marcados.has(i2.id)} aoMudar=${() => alternar(i2.id)}/>
          <${Miniatura} item=${i2} editavel/>
          <div class="cartao-meio">
            <div class="cartao-linha"><${CopiaRef} item=${i2}/><${Selo} tom=${TOM[i2.status]}>${ROT2[i2.status]}</${Selo}>${valorTxt(i2) && fe`<span class="cartao-valor">${valorTxt(i2)}</span>`}</div>
            <${Trilha} item=${i2}/>
            ${i2.status === "naosei" && i2.obs && fe`<p class="cartao-obs">Observação do código: ${i2.obs}</p>`}
            <div class="cartao-campos"><${SelMotivo} item=${i2}/><${Nota} item=${i2} campo="nota" dica="Observação"/></div>
          </div>
          <div class="cartao-acoes">
            ${i2.status === "naosei" && fe`<button class="bt bt-contorno bt-p" onClick=${() => {
      store.mudar(i2.id, { status: "pendente", enviadoEm: Date.now(), obs: "" });
      ui.aviso(`${i2.ref} reenviada para preencher`);
    }}><${Ico} n="enviar" s=${16}/> Reenviar</button>`}
            <button class="bt-ico" title="Editar" aria-label="Editar" onClick=${() => editar(i2)}><${Ico} n="lapis"/></button>
            <button class="bt-ico bt-ico-perigo" title="Excluir" aria-label="Excluir" onClick=${() => excluir([i2])}><${Ico} n="lixo"/></button>
          </div>
        </article>`)}</section>`)}
  </div>`;
  }
  function Codigos() {
    const s2 = useStore();
    const [q2, setQ] = G(ui.buscaInicial || ""), [modo, setModo] = G(pref.ler("cod-vista", "marca")), [ativo, setAtivo] = G(pref.ler("cod-ativo", null));
    const marcar = (e2, i2) => {
      const controle = e2.target.closest("button,input,select,label,a");
      const novo = ativo === i2.id && !controle ? null : i2.id;
      if (novo !== ativo) {
        setAtivo(novo);
        pref.gravar("cod-ativo", novo);
      }
    };
    const base = s2.itens.filter((i2) => i2.status === "respondido" && !faltaFoto(i2) && !(i2.enviadoSite && !i2.enviadoAtacado));
    const lista = base.filter((i2) => bate(i2, q2)).sort((a2, b2) => (a2.respondidoEm || 0) - (b2.respondidoEm || 0));
    const ordem = Y(() => {
      const dias = /* @__PURE__ */ new Map();
      for (const i2 of s2.itens) if (i2.respondidoEm && temCod(i2)) {
        const d2 = new Date(i2.respondidoEm).toDateString();
        if (!dias.has(d2)) dias.set(d2, []);
        dias.get(d2).push(i2);
      }
      const m2 = /* @__PURE__ */ new Map();
      for (const l2 of dias.values()) l2.sort((a2, b2) => a2.respondidoEm - b2.respondidoEm || String(a2.id).localeCompare(String(b2.id))).forEach((i2, k2) => m2.set(i2.id, k2 + 1));
      return m2;
    }, [s2.itens]);
    J(() => () => {
      const ids = store.itens.filter((i2) => i2.status === "respondido" && i2.visto === false).map((i2) => i2.id);
      if (ids.length) store.mudarVarios(ids, { visto: true });
    }, []);
    const grupos = modo === "marca" ? porMarca(lista).sort((a2, b2) => (a2.itens[0].respondidoEm || 0) - (b2.itens[0].respondidoEm || 0)) : [{ marca: "Ordem de envio", ordem: true, itens: lista }];
    const textoOrdem = (l2) => l2.map((i2) => `${ordem.get(i2.id) || "-"}. ${i2.marca} ${i2.ref} \u2014 ${codTxt(i2)}`).join("\n");
    const copiarGrupo = async (g2) => {
      await copiar(g2.ordem ? textoOrdem(g2.itens) : `${g2.marca}
` + g2.itens.map((i2) => `${i2.ref} \u2014 ${codTxt(i2)}`).join("\n"));
      ui.aviso(`${g2.itens.length} ${g2.itens.length === 1 ? "c\xF3digo copiado" : "c\xF3digos copiados"} de ${g2.marca}`);
    };
    const todosFeito = async () => {
      if (!await ui.perguntar({ titulo: `Marcar ${lista.length} como feito?`, texto: "Tudo o que est\xE1 nesta tela vai para o hist\xF3rico como publicado no site e no Atacado.", confirmar: "Marcar todos como feito" })) return;
      store.mudarVarios(lista.map((i2) => i2.id), { status: "feito", feitoEm: Date.now(), enviadoSite: true, enviadoAtacado: true, visto: true });
      ui.aviso(`${lista.length} refer\xEAncias foram para o hist\xF3rico`);
    };
    return fe`<div class=${cx("tela", ativo && lista.some((i2) => i2.id === ativo) && "tela-com-ativo")}><${Cab} titulo="Códigos recebidos" texto="Separados por marca. O número é a ordem em que o código foi enviado e não muda quando você dá baixa nos anteriores.">
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${async () => {
      await copiar(modo === "ordem" ? textoOrdem(lista) : porMarca(lista).map((g2) => `${g2.marca}
` + g2.itens.map((i2) => `${i2.ref} \u2014 ${codTxt(i2)}`).join("\n")).join("\n\n"));
      ui.aviso("Lista completa copiada");
    }}><${Ico} n="copiar"/> Copiar todos</button>
      <button class="bt bt-cheio" disabled=${!lista.length} onClick=${todosFeito}><${Ico} n="check"/> Marcar todos como feito</button></${Cab}>
    <div class="barra"><div class="segmento">${[["marca", "Por marca"], ["ordem", "Ordem de envio"]].map(([v2, r2]) => fe`<button class=${modo === v2 ? "on" : ""} onClick=${() => {
      setModo(v2);
      pref.gravar("cod-vista", v2);
    }}>${r2}</button>`)}</div><${Busca} q=${q2} setQ=${setQ}/></div>
    ${!lista.length ? fe`<${Vazio} icone="etiqueta" titulo=${base.length ? "Nada encontrado" : "Nenhum c\xF3digo para publicar"} texto=${base.length ? "Tente outra busca." : "Quando o c\xF3digo for preenchido, ele aparece aqui na hora."}/>` : grupos.map((g2) => fe`<section class=${cx("grupo grupo-codigos", ativo && g2.itens.some((i2) => i2.id === ativo) && "grupo-com-ativo")} key=${g2.marca}><h2 class="grupo-nome">${g2.marca}<span class="fila-qt">${g2.itens.length}</span><button class="bt bt-liso bt-p" onClick=${() => copiarGrupo(g2)}><${Ico} n="copiar" s=${15}/> Copiar referência — código</button></h2>
        ${g2.itens.map((i2, k2) => fe`<article class=${cx("cartao cartao-codigo", i2.visto === false && "cartao-novo", ativo === i2.id && "cartao-ativo")} key=${i2.id} style=${`--k:${Math.min(k2, 10)}`} data-brilho onClick=${(e2) => marcar(e2, i2)} aria-current=${ativo === i2.id ? "true" : null}>
          ${ativo === i2.id && fe`<span class="fazendo"><i></i>Fazendo agora</span>`}
          <span class="ordem" title="Ordem em que o código foi enviado naquele dia. O número não muda quando você conclui os anteriores.">${ordem.get(i2.id) || "\u2013"}º${!ehHoje(i2.respondidoEm) && i2.respondidoEm ? fe`<small>${dia(i2.respondidoEm).slice(0, 5)}</small>` : ""}</span>
          <${Miniatura} item=${i2} editavel/>
          <div class="cartao-meio">
            <div class="cartao-linha"><span class="cartao-marca">${i2.marca}</span><${CopiaRef} item=${i2}/>${i2.visto === false && fe`<${Selo} tom="novo">novo</${Selo}>`}<span class="cartao-valor">${valorTxt(i2)}</span><span class="cartao-quando">recebido ${ehHoje(i2.respondidoEm) ? "hoje \xE0s " + hora(i2.respondidoEm) : dia(i2.respondidoEm)}</span></div>
            <div class="cartao-cod"><${Etiqueta} item=${i2} grande onCopiar=${() => ui.aviso("C\xF3digo copiado")}/>
              <button class="bt-ico" title="Corrigir código" aria-label="Corrigir código" onClick=${() => corrigirCodigo(i2)}><${Ico} n="lapis"/></button>
              <button class="bt-ico" title="Ampliar fotos" aria-label="Ampliar fotos" onClick=${() => ui.ampliar(i2.fotos, 0, `${i2.marca} ${i2.ref}`)}><${Ico} n="lupa"/></button></div>
            <${Recados} item=${i2}/>
            ${faltaCor(i2) && fe`<button class="falta-cor" onClick=${() => marcarCores(i2)} title="Editar o que falta"><span><${Ico} n="cores" s=${18} w=${2}/></span><div><b>Falta</b><p>${i2.faltaCor}</p></div><${Ico} n="lapis" s=${15}/></button>`}
            <div class="cartao-campos"><${SelMotivo} item=${i2}/><${Nota} item=${i2} campo="notaPainel" dica="Sua observação"/></div>
          </div>
          <div class="cartao-acoes cartao-acoes-col">
            <${Caixa} ligado=${i2.enviadoSite} aoMudar=${(v2) => marcarSite(i2, v2)}>Enviado ao site</${Caixa}>
            <${Caixa} ligado=${i2.enviadoAtacado} aoMudar=${(v2) => marcarAtacado(i2, v2)}>Enviado ao Atacado</${Caixa}>
            <button class="bt bt-cheio" onClick=${() => concluir(i2)}><${Ico} n="check"/> Feito</button>
            <button class=${cx("bt bt-p", faltaCor(i2) ? "bt-cor" : "bt-liso")} onClick=${() => marcarCores(i2)} title="Anota o que falta (uma cor, por exemplo). Não marca o produto como feito."><${Ico} n="cores" s=${16}/> ${faltaCor(i2) ? "Editar o que falta" : "Faltam cores"}</button>
          </div>
        </article>`)}</section>`)}
  </div>`;
  }
  function Pendencias({ tipo, ir }) {
    const s2 = useStore();
    const [q2, setQ] = G(ui.buscaInicial || ""), [filtro, setFiltro] = G("");
    const soFoto = tipo === "semfoto";
    const base = soFoto ? s2.itens.filter((i2) => i2.status === "respondido" && faltaFoto(i2)) : s2.itens.filter(pendencia);
    const lista = base.filter((i2) => bate(i2, q2) && (soFoto || !filtro || tipoPend(i2) === filtro));
    const secoes = soFoto ? porMarca(lista) : [["fc", "Faltam fotos e c\xF3digo"], ["c", "Falta s\xF3 o c\xF3digo (as fotos est\xE3o aqui)"]].map(([t2, nome]) => ({ marca: nome, tipo: t2, itens: lista.filter((i2) => tipoPend(i2) === t2) })).filter((g2) => g2.itens.length);
    const rotulo = (i2) => atrasada(i2) ? ["Tenho as fotos \xB7 falta o c\xF3digo", "alerta"] : temCod(i2) ? ["C\xF3digo recebido \xB7 faltam as fotos", "azul"] : ["Faltam as fotos e o c\xF3digo", "alerta"];
    const recebi = (i2) => {
      store.mudar(i2.id, { motivoFoto: "", notaPainel: "", fotosEnviadas: false, conferidoNaoRecebido: false });
      ui.aviso(temCod(i2) ? `${i2.ref} foi para C\xF3digos recebidos` : `${i2.ref} voltou para Esperando c\xF3digo`);
    };
    return fe`<div class="tela"><${Cab} titulo=${soFoto ? "Faltam s\xF3 as fotos" : "Pend\xEAncias"} texto=${soFoto ? "O c\xF3digo j\xE1 chegou, mas ainda faltam as fotos oficiais para publicar. Quando receber, confirme aqui." : "Tudo o que est\xE1 parado sem c\xF3digo, separado pelo que falta."}>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(listaPendentes(lista, soFoto ? "c\xF3digo recebido, faltam fotos" : "pend\xEAncias"))}><${Ico} n="lista"/> Lista</button>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(catalogo(lista, soFoto ? "C\xF3digo recebido, faltam fotos" : "Pend\xEAncias"))}><${Ico} n="imprimir"/> Relatório com fotos</button></${Cab}>
    ${!soFoto && fe`<${ResumoPend} filtro=${filtro} setFiltro=${setFiltro} irFotos=${() => ir("semfoto")}/>`}
    <div class="barra"><${Busca} q=${q2} setQ=${setQ}/></div>
    ${!lista.length ? fe`<${Vazio} icone="foto" titulo=${base.length ? "Nada encontrado" : soFoto ? "Nenhum c\xF3digo esperando foto" : "Nenhuma pend\xEAncia"} texto=${base.length ? "Tente outra busca." : soFoto ? "Todos os c\xF3digos recebidos j\xE1 est\xE3o com as fotos." : "Nada parado sem foto ou sem c\xF3digo."}/>` : secoes.map((g2) => fe`<section class=${cx("grupo", g2.tipo && "grupo-pend grupo-pend-" + g2.tipo)} key=${g2.marca}><h2 class="grupo-nome">${g2.marca}<span class="fila-qt">${g2.itens.length}</span></h2>
        ${g2.itens.map((i2, k2) => fe`<article class="cartao" key=${i2.id} style=${`--k:${Math.min(k2, 10)}`}>
          <${Miniatura} item=${i2} editavel/>
          <div class="cartao-meio">
            <div class="cartao-linha">${!soFoto && fe`<span class="cartao-marca">${i2.marca}</span>`}<${CopiaRef} item=${i2}/><${Selo} tom=${rotulo(i2)[1]}>${rotulo(i2)[0]}</${Selo}>${temCod(i2) && fe`<${Etiqueta} item=${i2} onCopiar=${() => ui.aviso("C\xF3digo copiado")}/>`}</div>
            ${atrasada(i2) && fe`<p class="cartao-obs">Enviado para preencher em ${dia(chegouEm(i2))} e ainda sem código.</p>`}
            ${temCod(i2) && fe`<${Recados} item=${i2}/>`}
            <div class="cartao-campos"><${SelMotivo} item=${i2}/><${Nota} item=${i2} campo=${atrasada(i2) ? "nota" : "notaPainel"} dica=${atrasada(i2) ? "Observa\xE7\xE3o" : "Sua observa\xE7\xE3o"}/></div>
          </div>
          <div class="cartao-acoes">
            ${!atrasada(i2) && fe`<button class="bt bt-cheio bt-p" onClick=${() => recebi(i2)}><${Ico} n="check" s=${16}/> Recebi as fotos</button>`}
          </div>
        </article>`)}</section>`)}
  </div>`;
  }
  function Lembretes() {
    const s2 = useStore();
    const lista = s2.itens.filter((i2) => i2.status === "respondido" && i2.enviadoSite && !i2.enviadoAtacado);
    return fe`<div class="tela"><${Cab} titulo="Lembretes do Atacado" texto="Já estão no site, mas ainda não foram enviados ao Atacado."/>
    ${!lista.length ? fe`<${Vazio} icone="sino" titulo="Nenhum lembrete" texto="Quando você marcar um produto como enviado só ao site, ele fica guardado aqui."/>` : fe`<div class="grupo">${lista.map((i2, k2) => fe`<article class="cartao" key=${i2.id} style=${`--k:${k2}`}>
          <${Miniatura} item=${i2}/>
          <div class="cartao-meio"><div class="cartao-linha"><${CopiaRef} item=${i2}/><span class="cartao-valor">${i2.marca}</span><${Etiqueta} item=${i2} onCopiar=${() => ui.aviso("C\xF3digo copiado")}/></div>
            <p class="cartao-obs">No site desde ${ehHoje(i2.respondidoEm) ? "hoje" : dia(i2.respondidoEm)}. Falta o Atacado.</p><${Recados} item=${i2}/></div>
          <div class="cartao-acoes"><button class="bt bt-cheio" onClick=${() => concluir(i2, { enviadoAtacado: true })}><${Ico} n="check"/> Enviado ao Atacado</button></div>
        </article>`)}</div>`}
  </div>`;
  }
  function Cores({ ir }) {
    const s2 = useStore();
    const [q2, setQ] = G(ui.buscaInicial || "");
    const base = s2.itens.filter(faltaCor).sort((a2, b2) => (a2.faltaCorEm || a2.feitoEm || 0) - (b2.faltaCorEm || b2.feitoEm || 0));
    const lista = base.filter((i2) => bate(i2, q2) || q2 && (i2.faltaCor || "").toLowerCase().includes(q2.toLowerCase()));
    const [aberto, setAberto] = G(false), [fotos, setFotos] = G([]), [marca, setMarca] = G(""), [ref, setRef] = G(""), [valor, setValor] = G(""), [falta, setFalta] = G(""), [lendo, setLendo] = G(false), [sobre, setSobre] = G(false);
    const arq = Q(null);
    const receber = async (arquivos) => {
      setLendo(true);
      const n2 = await s2.lerFotos(arquivos);
      setFotos((f2) => [...f2, ...n2]);
      setLendo(false);
    };
    const marcas = [...new Set(s2.itens.map((i2) => i2.marca))].sort();
    const incluir = async (e2) => {
      e2.preventDefault();
      if (!marca.trim() || !ref.trim()) return ui.aviso("Preencha a marca e a refer\xEAncia.", "erro");
      if (!falta.trim()) return ui.aviso("Escreva a observa\xE7\xE3o: o que falta neste produto.", "erro");
      const igual = s2.itens.find((i2) => i2.marca === marca.trim().toUpperCase() && i2.ref === ref.trim());
      if (igual && !await ui.perguntar({ titulo: "Essa refer\xEAncia j\xE1 existe", texto: `${igual.marca} ${igual.ref} j\xE1 est\xE1 cadastrada. Incluir mesmo assim?`, confirmar: "Incluir mesmo assim" })) return;
      const [novo] = s2.adicionar([{ marca, ref, valores: valor.split(";").map((v2) => v2.trim()).filter(Boolean), fotos, status: "observacao", origem: "avulso" }]);
      store.mudar(novo.id, { faltaCor: falta.trim(), faltaCorEm: Date.now() });
      ui.aviso(`${marca.toUpperCase()} ${ref} inclu\xEDdo em \u201CCom observa\xE7\xE3o\u201D`);
      setFotos([]);
      setRef("");
      setValor("");
      setFalta("");
    };
    const paraPreencher = async (i2) => {
      if (!await ui.perguntar({ titulo: "A pend\xEAncia foi resolvida?", texto: `${i2.marca} \xB7 ${i2.ref} vai para \u201CFalta preencher\u201D, sem observa\xE7\xE3o e sem pend\xEAncia, como um produto que voc\xEA acabou de adicionar.`, confirmar: "Sim, mandar para preencher" })) return;
      const agora = Date.now();
      store.mudar(i2.id, { status: "pendente", faltaCor: "", faltaCorEm: null, nota: "", notaPainel: "", motivoFoto: "", obs: "", cadastradoEm: agora, enviadoEm: agora, data: hojeTxt(), visto: true });
      ui.aviso(`${i2.marca} ${i2.ref} foi para Falta preencher`);
    };
    const chegou = async (i2) => {
      if (!await ui.perguntar({ titulo: "O que faltava j\xE1 foi resolvido?", texto: `${i2.marca} \xB7 ${i2.ref} \u2014 \u201C${i2.faltaCor}\u201D. O produto sai desta lista${i2.status === "feito" ? " e continua no hist\xF3rico" : " e continua em C\xF3digos recebidos"}.`, confirmar: "Sim, est\xE1 completo" })) return;
      const antes = i2.faltaCor;
      store.mudar(i2.id, { faltaCor: "", faltaCorEm: null });
      ui.aviso(`${i2.marca} ${i2.ref} est\xE1 completo`, "ok", { rotulo: "Desfazer", fn: () => store.mudar(i2.id, { faltaCor: antes, faltaCorEm: Date.now() }) });
    };
    return fe`<div class="tela"><${Cab} titulo="Com observação" texto="Produtos em que ficou faltando alguma coisa (uma cor, por exemplo), já feitos ou não. Use o relatório para pedir à loja o que falta.">
      <button class=${cx("bt", aberto ? "bt-liso" : "bt-cheio")} onClick=${() => setAberto(!aberto)}><${Ico} n=${aberto ? "x" : "mais"}/> ${aberto ? "Fechar" : "Incluir produto com observa\xE7\xE3o"}</button>
      <button class="bt bt-contorno" onClick=${() => ir("hist")}><${Ico} n="historico"/> Escolher produtos já feitos</button>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(relatorioCores(lista))}><${Ico} n="imprimir"/> Relatório do que falta</button></${Cab}>
    ${aberto && fe`<form class=${cx("incluir", sobre && "incluir-solta")} onSubmit=${incluir}
        onDragOver=${(e2) => {
      e2.preventDefault();
      setSobre(true);
    }} onDragLeave=${(e2) => {
      if (!e2.currentTarget.contains(e2.relatedTarget)) setSobre(false);
    }} onDrop=${(e2) => {
      e2.preventDefault();
      setSobre(false);
      receber(e2.dataTransfer.files);
    }}>
      <div class="incluir-fotos">
        <input type="file" accept="image/*" multiple hidden ref=${arq} onChange=${(e2) => {
      receber(e2.target.files);
      e2.target.value = "";
    }}/>
        ${fotos.map((f2, k2) => fe`<div class="solta-foto" key=${k2} style=${`--k:${k2}`}><img src=${f2} alt=""/><button type="button" aria-label="Tirar foto" onClick=${() => setFotos(fotos.filter((_2, x2) => x2 !== k2))}><${Ico} n="x" s=${13} w=${2.4}/></button></div>`)}
        <button type="button" class="incluir-mais" onClick=${() => arq.current.click()}><${Ico} n="foto" s=${22}/><span>${lendo ? "Preparando\u2026" : sobre ? "Solte aqui" : fotos.length ? "Mais fotos" : "Arraste ou clique"}</span></button>
        ${!fotos.length && fe`<p class="incluir-dica">Arraste as fotos para cá, igual ao cadastro de produto novo, ou clique para escolher.</p>`}
      </div>
      <div class="incluir-campos">
        <label class="campo"><span>Marca</span><input class="entrada" list="marcas-obs" value=${marca} placeholder="Ex.: MODARE" onInput=${(e2) => setMarca(e2.target.value)}/><datalist id="marcas-obs">${marcas.map((m2) => fe`<option value=${m2}/>`)}</datalist></label>
        <label class="campo"><span>Referência</span><input class="entrada" value=${ref} placeholder="Ex.: 7232.102" onInput=${(e2) => setRef(e2.target.value)}/></label>
        <label class="campo"><span>Valor (opcional)</span><input class="entrada" inputmode="decimal" value=${valor} placeholder="0,00" onInput=${(e2) => setValor(e2.target.value)}/></label>
        <label class="campo campo-largo"><span>Observação: o que falta</span><input class="entrada" value=${falta} placeholder="Ex.: faltam as fotos da cor caramelo" onInput=${(e2) => setFalta(e2.target.value)}/></label>
      </div>
      <div class="incluir-pe"><small>Fica só nesta tela, até você clicar em “Falta preencher”.</small><button class="bt bt-cheio" data-ima><${Ico} n="mais"/> Incluir</button></div>
    </form>`}
    <div class="barra"><${Busca} q=${q2} setQ=${setQ} dica="Buscar marca, referência ou cor"/></div>
    ${!lista.length ? fe`<${Vazio} icone="cores" titulo=${base.length ? "Nada encontrado" : "Nenhum produto com observa\xE7\xE3o"} texto=${base.length ? "Tente outra busca." : "Use \u201CIncluir produto com observa\xE7\xE3o\u201D para cadastrar um aqui; ou marque \u201CFaltam cores\u201D em C\xF3digos recebidos; ou selecione v\xE1rios no Hist\xF3rico."}/>` : porMarca(lista).map((g2) => fe`<section class="grupo grupo-cores" key=${g2.marca}><h2 class="grupo-nome">${g2.marca}<span class="fila-qt">${g2.itens.length}</span></h2>
        ${g2.itens.map((i2, k2) => fe`<article class="cartao" key=${i2.id} style=${`--k:${Math.min(k2, 10)}`}>
          <${Miniatura} item=${i2} editavel/>
          <div class="cartao-meio">
            <div class="cartao-linha"><${CopiaRef} item=${i2}/><${Etiqueta} item=${i2} onCopiar=${() => ui.aviso("C\xF3digo copiado")}/>${i2.status === "observacao" ? fe`<${Selo} tom="azul">só observação</${Selo}>` : i2.status === "feito" ? fe`<${Selo} tom="ok">no site desde ${ehHoje(i2.feitoEm) ? "hoje" : dia(i2.feitoEm || i2.respondidoEm)}</${Selo}>` : fe`<${Selo} tom="alerta">ainda não feito</${Selo}>`}</div>
            <button class="falta-cor" onClick=${() => marcarCores(i2)} title="Editar o que falta"><span><${Ico} n="cores" s=${18} w=${2}/></span><div><b>Falta</b><p>${i2.faltaCor}</p></div><${Ico} n="lapis" s=${15}/></button>
            <${Recados} item=${i2}/>
          </div>
          <div class="cartao-acoes">${i2.status === "observacao" ? fe`<button class="bt bt-cheio bt-p" onClick=${() => paraPreencher(i2)} title="A pendência foi resolvida: manda para preencher o código, sem observação"><${Ico} n="enviar" s=${16}/> Falta preencher</button>
                <button class="bt-ico" title="Editar marca, referência e valor" aria-label="Editar" onClick=${() => editar(i2)}><${Ico} n="lapis"/></button>
                <button class="bt-ico bt-ico-perigo" title="Excluir" aria-label="Excluir" onClick=${() => excluir([i2])}><${Ico} n="lixo"/></button>` : fe`<button class="bt bt-contorno bt-p" onClick=${() => chegou(i2)}><${Ico} n="check" s=${16}/> Resolvido</button>`}</div>
        </article>`)}</section>`)}
  </div>`;
  }
  function Hoje() {
    const s2 = useStore();
    const [marca, setMarca] = G("");
    const base = s2.itens.filter((i2) => i2.status === "feito" && ehHoje(i2.feitoEm)).sort((a2, b2) => b2.feitoEm - a2.feitoEm);
    const lista = base.filter((i2) => !marca || i2.marca === marca), marcas = [...new Set(base.map((i2) => i2.marca))].sort();
    return fe`<div class="tela"><${Cab} titulo="Feitos hoje" texto=${base.length ? `${base.length} ${base.length === 1 ? "produto conclu\xEDdo" : "produtos conclu\xEDdos"} hoje.` : "O que voc\xEA concluir hoje aparece aqui."}>
      <select class="sel" value=${marca} onChange=${(e2) => setMarca(e2.target.value)} aria-label="Marca"><option value="">Todas as marcas</option>${marcas.map((m2) => fe`<option value=${m2}>${m2}</option>`)}</select>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(relatorioCodigos(lista, "Feitos hoje"))}><${Ico} n="imprimir"/> Gerar relatório</button></${Cab}>
    ${!lista.length ? fe`<${Vazio} icone="check" titulo="Nada concluído hoje ainda" texto="Marque um código como feito para ele aparecer aqui."/>` : fe`<div class="grade">${lista.map((i2, k2) => fe`<article class="quadro" key=${i2.id} style=${`--k:${Math.min(k2, 14)}`}>
          <${Foto} src=${i2.fotos && i2.fotos[0]} onClick=${() => ui.ampliar(i2.fotos, 0, `${i2.marca} ${i2.ref}`)}/>
          <div class="quadro-txt"><small>${i2.marca} · ${hora(i2.feitoEm)}</small><b>${i2.ref}</b><${Etiqueta} item=${i2} onCopiar=${() => ui.aviso("C\xF3digo copiado")}/></div>
          <div class="quadro-caixas"><${Caixa} ligado=${i2.enviadoSite} aoMudar=${(v2) => store.mudar(i2.id, { enviadoSite: v2 })}>Site</${Caixa}><${Caixa} ligado=${i2.enviadoAtacado} aoMudar=${(v2) => store.mudar(i2.id, { enviadoAtacado: v2 })}>Atacado</${Caixa}></div>
          ${faltaCor(i2) && fe`<p class="quadro-falta"><${Ico} n="cores" s=${14}/> ${i2.faltaCor}</p>`}
          <div class="quadro-acoes"><button class=${cx("bt-ico", faltaCor(i2) && "bt-ico-cor")} title=${faltaCor(i2) ? "Editar a observa\xE7\xE3o do que falta" : "Colocar observa\xE7\xE3o do que falta"} aria-label="Observação do que falta" onClick=${() => marcarCores(i2)}><${Ico} n="cores"/></button>
            <button class="bt-ico" title="Baixar fotos" aria-label="Baixar fotos" onClick=${() => baixarFotos(i2)}><${Ico} n="baixar"/></button>
            <button class="bt-ico" title="Restaurar para Códigos recebidos" aria-label="Restaurar" onClick=${() => restaurar(i2)}><${Ico} n="desfazer"/></button>
            <button class="bt-ico bt-ico-perigo" title="Apagar" aria-label="Apagar" onClick=${() => excluir([i2])}><${Ico} n="lixo"/></button></div>
        </article>`)}</div>`}
  </div>`;
  }
  function Historico2({ ir }) {
    const s2 = useStore();
    const [modo, setModo] = G(pref.ler("hist-modo", "catalogo")), [q2, setQ] = G(ui.buscaInicial || ""), [marca, setMarca] = G(""), [limite, setLimite] = G(36), [marcados, setMarcados] = G(/* @__PURE__ */ new Set());
    const quando = (i2) => i2.feitoEm || i2.respondidoEm || 0;
    const base = Y(() => s2.itens.filter((i2) => i2.status === "feito" || i2.enviadoSite || i2.enviadoAtacado).sort((a2, b2) => quando(b2) - quando(a2)), [s2.itens]);
    const marcas = Y(() => [...new Set(base.map((i2) => i2.marca))].sort(), [base]);
    const lista = base.filter((i2) => bate(i2, q2) && (!marca || i2.marca === marca));
    const observarVarios = async () => {
      const alvo = lista.filter((i2) => marcados.has(i2.id));
      const r2 = await ui.perguntar({
        titulo: `Observa\xE7\xE3o para ${alvo.length} ${alvo.length === 1 ? "produto" : "produtos"}`,
        texto: alvo.slice(0, 6).map((i2) => `${i2.marca} ${i2.ref}`).join(", ") + (alvo.length > 6 ? "\u2026" : "") + ". A mesma observa\xE7\xE3o vale para todos; depois d\xE1 para editar cada um.",
        confirmar: "Salvar e separar",
        campos: [{ nome: "falta", rotulo: "O que falta (cores, fotos de uma cor, outra coisa)", dica: "Ex.: faltam as fotos da cor caramelo" }]
      });
      if (!r2) return;
      const txt = (r2.falta || "").trim();
      if (!txt) return ui.aviso("Escreva o que falta para os produtos ficarem separados.", "erro");
      store.mudarVarios(alvo.map((i2) => i2.id), { faltaCor: txt, faltaCorEm: Date.now() });
      setMarcados(/* @__PURE__ */ new Set());
      ui.aviso(`${alvo.length} ${alvo.length === 1 ? "produto separado" : "produtos separados"} em \u201CCom observa\xE7\xE3o\u201D`, "ok", { rotulo: "Ver", fn: () => ir("cores") });
    };
    const alternar = (id) => {
      const n2 = new Set(marcados);
      n2.has(id) ? n2.delete(id) : n2.add(id);
      setMarcados(n2);
    };
    const remessas = Y(() => {
      const m2 = /* @__PURE__ */ new Map();
      for (const i2 of lista) {
        const k2 = i2.origem === "lista" ? "L" + i2.data : "D" + dia(quando(i2));
        if (!m2.has(k2)) m2.set(k2, { k: k2, lista: i2.origem === "lista", data: i2.origem === "lista" ? i2.data : dia(quando(i2)), itens: [] });
        m2.get(k2).itens.push(i2);
      }
      return [...m2.values()].map((r2) => {
        const total = r2.lista ? s2.itens.filter((i2) => i2.origem === "lista" && i2.data === r2.data).length : r2.itens.length;
        const fim = s2.fins.filter((t2) => dia(t2) === dia(r2.itens[0].respondidoEm || r2.itens[0].feitoEm)).sort().pop();
        return { ...r2, total, fim };
      });
    }, [lista, s2.fins]);
    return fe`<div class="tela"><${Cab} titulo="Histórico" texto=${`${base.length} ${base.length === 1 ? "produto j\xE1 conclu\xEDdo" : "produtos j\xE1 conclu\xEDdos"}. Marque os produtos para colocar uma observa\xE7\xE3o do que falta.`}>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(relatorioCodigos(lista, "Hist\xF3rico de c\xF3digos"))}><${Ico} n="imprimir"/> Imprimir relatório</button>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(catalogo(lista))}><${Ico} n="grade"/> Catálogo com fotos</button></${Cab}>
    <div class="barra">
      <div class="segmento">${[["catalogo", "Cat\xE1logo"], ["remessa", "Por remessa"]].map(([v2, r2]) => fe`<button class=${modo === v2 ? "on" : ""} onClick=${() => {
      setModo(v2);
      pref.gravar("hist-modo", v2);
    }}>${r2}</button>`)}</div>
      <${Busca} q=${q2} setQ=${setQ}/>
      <select class="sel" value=${marca} onChange=${(e2) => setMarca(e2.target.value)} aria-label="Marca"><option value="">Todas as marcas</option>${marcas.map((m2) => fe`<option value=${m2}>${m2}</option>`)}</select>
      ${marcados.size > 0 && fe`<button class="bt bt-cheio" onClick=${observarVarios}><${Ico} n="cores"/> Colocar observação em ${marcados.size}</button>`}
      ${marcados.size > 0 && fe`<button class="bt bt-perigo" onClick=${async () => await excluir(lista.filter((i2) => marcados.has(i2.id)), "Elas saem do hist\xF3rico e n\xE3o podem ser recuperadas.") && setMarcados(/* @__PURE__ */ new Set())}><${Ico} n="lixo"/> Apagar ${marcados.size}</button>`}
    </div>
    ${!lista.length ? fe`<${Vazio} icone="historico" titulo=${base.length ? "Nada encontrado" : "O hist\xF3rico est\xE1 vazio"} texto=${base.length ? "Mude a busca ou a marca." : "Os produtos conclu\xEDdos ficam guardados aqui."}/>` : modo === "catalogo" ? fe`
        <div class="grade">${lista.slice(0, limite).map((i2, k2) => fe`<article class=${cx("quadro", marcados.has(i2.id) && "quadro-marcado")} key=${i2.id} style=${`--k:${Math.min(k2 % 36, 14)}`}>
          <${Foto} src=${i2.fotos && i2.fotos[0]} onClick=${() => ui.ampliar(i2.fotos, 0, `${i2.marca} ${i2.ref}`)}/>
          <span class="quadro-marca"><${Caixa} ligado=${marcados.has(i2.id)} aoMudar=${() => alternar(i2.id)}/></span>
          <div class="quadro-txt"><small>${i2.marca} · ${dia(quando(i2))}</small><b>${i2.ref}</b><${Etiqueta} item=${i2} onCopiar=${() => ui.aviso("C\xF3digo copiado")}/></div>
          ${faltaCor(i2) && fe`<p class="quadro-falta"><${Ico} n="cores" s=${14}/> ${i2.faltaCor}</p>`}
          <div class="quadro-acoes"><button class=${cx("bt bt-liso bt-p", faltaCor(i2) && "bt-cor")} onClick=${() => marcarCores(i2)}><${Ico} n="cores" s=${15}/> ${faltaCor(i2) ? "Editar observa\xE7\xE3o" : "Observa\xE7\xE3o"}</button>
            ${i2.status === "feito" && fe`<button class="bt bt-liso bt-p" title="Voltar para Códigos recebidos (marcado como feito sem querer)" onClick=${() => restaurar(i2)}><${Ico} n="desfazer" s=${15}/> Restaurar</button>`}</div>
        </article>`)}</div>
        ${lista.length > limite && fe`<button class="bt bt-contorno bt-centro" onClick=${() => setLimite(limite + 36)}>Carregar mais (${lista.length - limite} restantes)</button>`}` : remessas.map((r2) => fe`<section class="remessa" key=${r2.k}>
          <header><div><h2>${r2.lista ? `Fotos adicionadas em ${r2.data}` : `Cadastros de ${r2.data}`}</h2>
            <p>${r2.itens.length} de ${r2.total} ${r2.total === 1 ? "conclu\xEDda" : "conclu\xEDdas"}${r2.fim ? ` \xB7 tudo preenchido \xE0s ${hora(r2.fim)}` : ""}</p></div>
            <div class="remessa-barra" title=${`${r2.itens.length} de ${r2.total}`}><i style=${`width:${Math.round(r2.itens.length / Math.max(1, r2.total) * 100)}%`}></i></div>
            <button class="bt bt-liso bt-p" onClick=${async () => {
      await copiar(porMarca(r2.itens).map((g2) => `${g2.marca}
` + g2.itens.map((i2) => `${i2.ref} \u2014 ${codTxt(i2)}`).join("\n")).join("\n\n"));
      ui.aviso("Remessa copiada");
    }}><${Ico} n="copiar" s=${15}/> Copiar remessa</button>
            <button class="bt-ico bt-ico-perigo" title="Apagar grupo" aria-label="Apagar grupo" onClick=${() => excluir(r2.itens, "O grupo inteiro sai do hist\xF3rico e n\xE3o pode ser recuperado.")}><${Ico} n="lixo"/></button></header>
          <div class="remessa-itens">${r2.itens.map((i2) => fe`<div class="remessa-item" key=${i2.id}><${Foto} src=${i2.fotos && i2.fotos[0]} onClick=${() => ui.ampliar(i2.fotos, 0, `${i2.marca} ${i2.ref}`)}/><span><small>${i2.marca}</small><b>${i2.ref}</b></span><${Etiqueta} item=${i2} onCopiar=${() => ui.aviso("C\xF3digo copiado")}/>${i2.status === "feito" && fe`<button class="bt-ico" title="Restaurar para Códigos recebidos" aria-label="Restaurar" onClick=${() => restaurar(i2)}><${Ico} n="desfazer" s=${17}/></button>`}</div>`)}</div>
        </section>`)}
  </div>`;
  }
  function Config() {
    const s2 = useStore();
    const [u2, setU] = G(""), [p2, setP] = G(""), [erro, setErro] = G(""), [criando, setCriando] = G(false);
    const [som, setSom] = G(pref.ler("som", true)), [perm, setPerm] = G(typeof Notification === "undefined" ? "sem" : Notification.permission);
    const arq = Q(null);
    const antigos = s2.itens.filter((i2) => i2.status === "respondido" && temCod(i2) && !faltaFoto(i2) && i2.respondidoEm && !ehHoje(i2.respondidoEm));
    J(() => {
      s2.listarAcessos();
    }, []);
    const criar = async (e2) => {
      e2.preventDefault();
      setCriando(true);
      const r2 = await s2.criarAcesso(u2, p2);
      setCriando(false);
      setErro(r2);
      if (!r2) {
        setU("");
        setP("");
        ui.aviso("Acesso criado");
      }
    };
    const importar = async (e2) => {
      const f2 = e2.target.files[0];
      e2.target.value = "";
      if (!f2) return;
      if (!await ui.perguntar({ titulo: "Restaurar este backup?", texto: `\u201C${f2.name}\u201D vai substituir todos os produtos que est\xE3o no sistema agora. Isso n\xE3o pode ser desfeito.`, confirmar: "Substituir tudo", perigo: true })) return;
      try {
        const n2 = s2.restaurar(await f2.text());
        ui.aviso(`Backup restaurado: ${n2} produtos`);
      } catch (x2) {
        ui.aviso(x2.message || "Arquivo de backup inv\xE1lido.", "erro");
      }
    };
    const base = location.origin + location.pathname;
    return fe`<div class="tela"><${Cab} titulo="Configurações" texto="Acessos, backup e avisos deste painel."/>
    <div class="config">
      <section class="bloco"><h2><${Ico} n="usuario"/> Acessos ao painel</h2>
        <ul class="acessos">${s2.usuarios.map((x2) => fe`<li key=${x2.id}><span class="acesso-letra">${x2.usuario[0].toUpperCase()}</span><b>${x2.usuario}</b>${s2.user && x2.usuario === s2.user.usuario ? fe`<${Selo} tom="azul">você</${Selo}>` : fe`<button class="bt-ico bt-ico-perigo" aria-label=${"Remover " + x2.usuario} title="Remover acesso" onClick=${async () => {
      if (await ui.perguntar({ titulo: `Remover o acesso de ${x2.usuario}?`, texto: "Essa pessoa n\xE3o vai mais conseguir entrar no painel.", confirmar: "Remover", perigo: true })) {
        const r2 = await s2.removerAcesso(x2);
        ui.aviso(r2 || "Acesso removido", r2 ? "erro" : "ok");
      }
    }}><${Ico} n="lixo"/></button>`}</li>`)}</ul>
        <form class="acesso-novo" onSubmit=${criar}>
          <label class="campo"><span>Novo usuário (mín. 3 letras)</span><input class="entrada" value=${u2} autocapitalize="none" autocomplete="off" onInput=${(e2) => setU(e2.target.value)}/></label>
          <label class="campo"><span>Senha (mín. 6)</span><input class="entrada" type="password" value=${p2} autocomplete="new-password" onInput=${(e2) => setP(e2.target.value)}/></label>
          <button class="bt bt-cheio" disabled=${criando || !u2 || !p2}>${criando ? "Criando\u2026" : "Criar acesso"}</button>
        </form>${erro && fe`<p class="erro"><${Ico} n="alerta" s=${15}/> ${erro}</p>`}
      </section>
      <section class="bloco"><h2><${Ico} n="baixar"/> Backup</h2>
        <p>Guarde um arquivo com todos os produtos. Importar um backup substitui tudo o que está no sistema.</p>
        <div class="bloco-acoes"><button class="bt bt-contorno" onClick=${() => {
      baixar(`backup-codigos-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, s2.backup(), "application/json");
      ui.aviso(`Backup exportado com ${s2.itens.length} produtos`);
    }}><${Ico} n="baixar"/> Exportar backup</button>
          <button class="bt bt-liso" onClick=${() => arq.current.click()}>Importar backup</button><input type="file" accept=".json,application/json" hidden ref=${arq} onChange=${importar}/></div>
      </section>
      <section class="bloco"><h2><${Ico} n="check"/> Concluir códigos antigos</h2>
        <p>Marca como feito (site e Atacado) tudo o que recebeu código <b>antes de hoje</b> e ainda aparece como aguardando publicação. Os de hoje não são alterados.</p>
        <button class="bt bt-contorno" disabled=${!antigos.length} onClick=${async () => {
      if (!await ui.perguntar({ titulo: `Marcar ${antigos.length} ${antigos.length === 1 ? "produto antigo" : "produtos antigos"} como feito?`, texto: "Eles saem de C\xF3digos recebidos e v\xE3o para o hist\xF3rico como j\xE1 publicados no site e no Atacado. D\xE1 para restaurar um por um depois, se precisar.", confirmar: "Marcar como feito" })) return;
      s2.mudarVarios(antigos.map((i2) => i2.id), (i2) => ({ status: "feito", feitoEm: i2.respondidoEm || Date.now(), enviadoSite: true, enviadoAtacado: true, visto: true }));
      ui.aviso(`${antigos.length} ${antigos.length === 1 ? "produto foi" : "produtos foram"} para o hist\xF3rico`);
    }}><${Ico} n="check"/> ${antigos.length ? `Concluir ${antigos.length} de dias anteriores` : "Nada antigo para concluir"}</button>
      </section>
      <section class="bloco"><h2><${Ico} n="sino"/> Avisos</h2>
        <button class=${cx("chave", som && "on")} role="switch" aria-checked=${som} onClick=${() => {
      pref.gravar("som", !som);
      setSom(!som);
    }}><i></i> Som ao chegar código novo</button>
        ${perm === "default" && fe`<button class="bt bt-contorno" onClick=${async () => setPerm(await Notification.requestPermission())}>Ativar notificações do navegador</button>`}
        ${perm === "granted" && fe`<p class="dica-linha"><${Ico} n="check" s=${16}/> Notificações do navegador ativadas.</p>`}
        ${perm === "denied" && fe`<p class="dica-linha"><${Ico} n="alerta" s=${16}/> As notificações estão bloqueadas neste navegador. Libere nas permissões do site.</p>`}
      </section>
      <section class="bloco"><h2><${Ico} n="wifi"/> Conexão e links</h2>
        <p>${s2.modo === "supabase" ? "Online \xB7 Supabase. O que \xE9 feito no painel aparece na tela de c\xF3digos na hora, e vice-versa." : s2.modo === "demo" ? "Demonstra\xE7\xE3o: dados fict\xEDcios, nada \xE9 salvo." : "Modo local: os dados ficam s\xF3 neste navegador."}</p>
        ${[["?modo=codigos", "Abre direto na tela de preencher c\xF3digos"], ["?modo=painel", "Abre direto no painel"], ["?demo=1", "Demonstra\xE7\xE3o com dados fict\xEDcios"]].map(([l2, t2]) => fe`<button class="link-copia" onClick=${async () => {
      await copiar(base + l2);
      ui.aviso("Link copiado");
    }}><code>${l2}</code><span>${t2}</span><${Ico} n="copiar" s=${15}/></button>`)}
      </section>
    </div></div>`;
  }
  function Painel({ tela, ir }) {
    return { novo: fe`<${Novo} ir=${ir}/>`, espera: fe`<${Espera} key="e"/>`, codigos: fe`<${Codigos} key="c"/>`, semfoto: fe`<${Pendencias} key="sf" tipo="semfoto" ir=${ir}/>`, pend: fe`<${Pendencias} key="p" tipo="pend" ir=${ir}/>`, lembretes: fe`<${Lembretes}/>`, cores: fe`<${Cores} key="co" ir=${ir}/>`, hoje: fe`<${Hoje}/>`, hist: fe`<${Historico2} key="h" ir=${ir}/>`, config: fe`<${Config}/>` }[tela];
  }

  // entrega/CodigoDasFotos/src/app.js
  function Avisos() {
    const u2 = useUi();
    return fe`<div class="avisos" role="status" aria-live="polite">${u2.avisos.map((a2) => fe`
    <div class=${"aviso aviso-" + a2.tom} key=${a2.id}>
      <span class="aviso-ico"><${Ico} n=${a2.tom === "erro" ? "alerta" : a2.tom === "info" ? "sino" : "check"} s=${16} w=${2}/></span>
      <span>${a2.texto}</span>
      ${a2.acao && fe`<button class="aviso-acao" onClick=${() => {
      a2.acao.fn();
      u2.avisos = u2.avisos.filter((x2) => x2 !== a2);
      u2.avisar();
    }}>${a2.acao.rotulo}</button>`}
    </div>`)}</div>`;
  }
  function Dialogo() {
    const u2 = useUi(), d2 = u2.dialogo;
    const [v2, setV] = G({});
    J(() => {
      if (d2) setV(Object.fromEntries((d2.campos || []).map((c2) => [c2.nome, c2.valor || ""])));
    }, [d2]);
    if (!d2) return null;
    const fechar = (r2) => {
      u2.dialogo = null;
      u2.avisar();
      d2.ok(r2);
    };
    const enviar = (e2) => {
      e2.preventDefault();
      fechar(d2.campos ? v2 : true);
    };
    return fe`<div class="veu" onMouseDown=${(e2) => e2.target === e2.currentTarget && fechar(null)}>
    <form class="dialogo" role="dialog" aria-modal="true" aria-label=${d2.titulo} onSubmit=${enviar} onKeyDown=${(e2) => e2.key === "Escape" && fechar(null)}>
      <h3>${d2.titulo}</h3>
      ${d2.texto && fe`<p>${d2.texto}</p>`}
      ${(d2.campos || []).map((c2, k2) => fe`<label class="campo"><span>${c2.rotulo}</span>
        <input class=${cx("entrada", c2.grande && "entrada-codigo", c2.brilho && "entrada-brilho")} value=${v2[c2.nome] || ""} placeholder=${c2.dica || ""} autofocus=${k2 === 0}
          ref=${(el) => {
      if (el && k2 === 0 && !el.dataset.f) {
        el.dataset.f = 1;
        setTimeout(() => {
          el.focus();
          el.select();
        }, 40);
      }
    }}
          onInput=${(e2) => setV({ ...v2, [c2.nome]: e2.target.value })}/></label>`)}
      <div class="dialogo-acoes">
        <button type="button" class="bt bt-liso" onClick=${() => fechar(null)}>${d2.cancelar || "Cancelar"}</button>
        ${d2.extra && fe`<button type="button" class="bt bt-liso" onClick=${() => fechar(d2.extra.valor)}>${d2.extra.rotulo}</button>`}
        <button type="submit" class=${cx("bt", d2.perigo ? "bt-perigo" : "bt-cheio")} ref=${(el) => {
      if (el && !d2.campos && !el.dataset.f) {
        el.dataset.f = 1;
        setTimeout(() => el.focus(), 40);
      }
    }}>${d2.confirmar || "Confirmar"}</button>
      </div>
    </form></div>`;
  }
  function Ampliacao() {
    const u2 = useUi(), z2 = u2.zoom;
    J(() => {
      if (!z2) return;
      const k2 = (e2) => {
        if (e2.key === "Escape") {
          u2.zoom = null;
          u2.avisar();
        }
        if (e2.key === "ArrowRight") {
          u2.zoom = { ...z2, i: (z2.i + 1) % z2.fotos.length };
          u2.avisar();
        }
        if (e2.key === "ArrowLeft") {
          u2.zoom = { ...z2, i: (z2.i - 1 + z2.fotos.length) % z2.fotos.length };
          u2.avisar();
        }
      };
      addEventListener("keydown", k2, true);
      return () => removeEventListener("keydown", k2, true);
    }, [z2]);
    if (!z2) return null;
    const ir = (d2) => {
      u2.zoom = { ...z2, i: (z2.i + d2 + z2.fotos.length) % z2.fotos.length };
      u2.avisar();
    };
    return fe`<div class="zoom" onClick=${() => {
      u2.zoom = null;
      u2.avisar();
    }}>
    <button class="zoom-x" aria-label="Fechar"><${Ico} n="x" s=${22}/></button>
    ${z2.fotos.length > 1 && fe`<button class="zoom-seta zoom-esq" aria-label="Foto anterior" onClick=${(e2) => {
      e2.stopPropagation();
      ir(-1);
    }}><${Ico} n="voltar" s=${22}/></button>`}
    <img key=${z2.i} src=${z2.fotos[z2.i]} alt=${z2.legenda} onClick=${(e2) => e2.stopPropagation()}/>
    ${z2.fotos.length > 1 && fe`<button class="zoom-seta zoom-dir" aria-label="Próxima foto" onClick=${(e2) => {
      e2.stopPropagation();
      ir(1);
    }}><${Ico} n="seta" s=${22}/></button>`}
    <div class="zoom-pe" onClick=${(e2) => e2.stopPropagation()}><b>${z2.legenda}</b>${z2.fotos.length > 1 && fe`<span>${z2.i + 1} de ${z2.fotos.length}</span>`}
      <div class="zoom-tira">${z2.fotos.map((f2, k2) => fe`<button class=${k2 === z2.i ? "on" : ""} onClick=${() => {
      u2.zoom = { ...z2, i: k2 };
      u2.avisar();
    }}><img src=${f2} alt=""/></button>`)}</div></div>
  </div>`;
  }
  function Paleta({ telas, irPara, soCodigos }) {
    const u2 = useUi(), s2 = useStore();
    const [q2, setQ] = G(""), [sel, setSel] = G(0);
    J(() => {
      if (u2.paleta) {
        setQ("");
        setSel(0);
      }
    }, [u2.paleta]);
    const linhas = Y(() => {
      const t2 = telas.filter((x2) => !q2 || x2.rotulo.toLowerCase().includes(q2.toLowerCase())).map((x2) => ({ tipo: "tela", ...x2 }));
      const r2 = q2.length > 1 ? s2.itens.filter((i2) => bate(i2, q2) && (soCodigos ? ["pendente", "naosei"].includes(i2.status) || i2.status === "respondido" && faltaFoto(i2) : true)).slice(0, 7).map((i2) => ({ tipo: "ref", item: i2 })) : [];
      return [...r2, ...t2];
    }, [q2, telas, s2.itens, u2.paleta]);
    if (!u2.paleta) return null;
    const fechar = () => {
      u2.paleta = false;
      u2.avisar();
    };
    const usar = (l2) => {
      if (!l2) return;
      fechar();
      if (l2.tipo === "tela") irPara(l2.id);
      else irPara(l2.item, true);
    };
    return fe`<div class="veu veu-topo" onMouseDown=${(e2) => e2.target === e2.currentTarget && fechar()}>
    <div class="paleta" role="dialog" aria-label="Busca geral">
      <div class="paleta-busca"><${Ico} n="busca"/><input autofocus placeholder="Buscar referência, marca, código ou tela" value=${q2}
        ref=${(el) => el && setTimeout(() => el.focus(), 30)}
        onInput=${(e2) => {
      setQ(e2.target.value);
      setSel(0);
    }}
        onKeyDown=${(e2) => {
      if (e2.key === "Escape") fechar();
      if (e2.key === "ArrowDown") {
        e2.preventDefault();
        setSel(Math.min(linhas.length - 1, sel + 1));
      }
      if (e2.key === "ArrowUp") {
        e2.preventDefault();
        setSel(Math.max(0, sel - 1));
      }
      if (e2.key === "Enter") usar(linhas[sel]);
    }}/><kbd>Esc</kbd></div>
      <div class="paleta-lista">${linhas.map((l2, k2) => l2.tipo === "tela" ? fe`<button class=${cx("paleta-linha", k2 === sel && "on")} onMouseEnter=${() => setSel(k2)} onClick=${() => usar(l2)}><${Ico} n=${l2.ico}/><span>${l2.rotulo}</span><em>Abrir tela</em></button>` : fe`<button class=${cx("paleta-linha", k2 === sel && "on")} onMouseEnter=${() => setSel(k2)} onClick=${() => usar(l2)}>
            ${l2.item.fotos && l2.item.fotos[0] ? fe`<img src=${l2.item.fotos[0]} alt=""/>` : fe`<${Ico} n="foto"/>`}
            <span><b>${l2.item.ref}</b> ${l2.item.marca}</span><em>${codTxt(l2.item) || ROTULO_STATUS[l2.item.status]}</em></button>`)}
        ${!linhas.length && fe`<p class="paleta-nada">Nada encontrado para “${q2}”.</p>`}</div>
    </div></div>`;
  }
  var ROTULO_STATUS = { observacao: "Com observa\xE7\xE3o", rascunho: "Rascunho", pendente: "Aguardando c\xF3digo", naosei: "C\xF3digo n\xE3o encontrado", respondido: "C\xF3digo recebido", feito: "No site" };
  function useTema() {
    const [tema, setTema] = G(() => pref.ler("tema", matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro"));
    J(() => {
      document.documentElement.dataset.tema = tema;
      pref.gravar("tema", tema);
    }, [tema]);
    const trocar = (e2) => {
      const r2 = e2.currentTarget.getBoundingClientRect(), novo = tema === "claro" ? "escuro" : "claro";
      const raiz = document.documentElement;
      raiz.style.setProperty("--tx", r2.left + r2.width / 2 + "px");
      raiz.style.setProperty("--ty", r2.top + r2.height / 2 + "px");
      if (!podeTransicao()) return setTema(novo);
      raiz.classList.add("trocando-tema");
      const t2 = document.startViewTransition(() => {
        raiz.dataset.tema = novo;
        setTema(novo);
        return new Promise((ok) => setTimeout(ok, 30));
      });
      t2.ready.catch(() => {
      });
      t2.finished.catch(() => {
      }).finally(() => raiz.classList.remove("trocando-tema"));
    };
    return [tema, trocar];
  }
  function Entrada({ escolher, numeros }) {
    const [sobre, setSobre] = G(null);
    const portas = [
      { id: "escritorio", nome: "C\xF3digos", frase: "Preencher os c\xF3digos das fotos", detalhe: "Aberto, sem senha", ico: "mesa", n: numeros.espera, nTxt: "esperando c\xF3digo" },
      { id: "painel", nome: "Meu painel", frase: "Cadastrar produtos e publicar no site", detalhe: "Entra com usu\xE1rio e senha", ico: "loja", n: numeros.codigos, nTxt: "c\xF3digos para publicar" }
    ];
    return fe`<main class="portaria">
    <header class="portaria-topo"><span class="marca-nome"><i class="marca-ponto"></i>Códigos das Fotos</span><span class="logo24 logo24-g" role="img" aria-label="Calçados 24h"><b>Calçados</b><i>24h</i></span></header>
    <div class=${cx("portas", sobre && "portas-" + sobre)}>
      ${portas.map((p2, k2) => fe`<button class=${"porta porta-" + p2.id} onMouseEnter=${() => setSobre(p2.id)} onMouseLeave=${() => setSobre(null)} onFocus=${() => setSobre(p2.id)} onBlur=${() => setSobre(null)} onClick=${() => escolher(p2.id)}>
        <span class="porta-fundo" aria-hidden="true"></span>
        <span class="porta-ico"><${Ico} n=${p2.ico} s=${24}/></span>
        <span class="porta-nome"><${Letras} t=${p2.nome} atraso=${650 + k2 * 180}/></span>
        <span class="porta-frase">${p2.frase}</span>
        <span class="porta-pe"><span>${p2.detalhe}</span><span class="porta-num"><b><${Rola} v=${p2.n}/></b> ${p2.nTxt}</span></span>
        <span class="porta-ir"><${Ico} n="seta" s=${22}/></span>
      </button>`)}
    </div>
    <div class="esteira" aria-hidden="true"><div>${[0, 1].map(() => fe`<span>Produto cadastrado</span><i></i><span>Código das fotos preenchido</span><i></i><span>Publicado no site e no Atacado</span><i></i><span>Guardado no histórico</span><i></i>`)}</div></div>
  </main>`;
  }
  function Doca({ telas, tela, ir }) {
    const ref = Q(null);
    J(() => {
      const d2 = ref.current, a2 = d2 && d2.querySelector(".aba.on");
      if (a2 && d2.scrollWidth > d2.clientWidth) d2.scrollLeft = a2.offsetLeft - (d2.clientWidth - a2.offsetWidth) / 2;
    }, [tela]);
    return fe`<nav class=${cx("doca", telas.length > 6 && "doca-muitas")} aria-label="Telas" ref=${ref}>${telas.map((t2) => fe`
    <button class=${cx("aba", t2.id === tela && "on", t2.alerta && "aba-alerta", t2.destaque && "aba-destaque")} onClick=${() => ir(t2.id)} aria-current=${t2.id === tela ? "page" : null} title=${t2.rotulo}>
      <${Ico} n=${t2.ico}/><span class="aba-nome">${t2.curto || t2.rotulo}</span>
      ${t2.n > 0 && fe`<span class="aba-n"><${Rola} v=${t2.n}/></span>`}
    </button>`)}</nav>`;
  }
  function Conexao() {
    const s2 = useStore();
    const tom = !s2.online ? "fora" : s2.modo === "supabase" ? "on" : s2.modo === "demo" ? "demo" : "local";
    const txt = !s2.online ? "Sem internet" : s2.modo === "supabase" ? "Online \xB7 Supabase" : s2.modo === "demo" ? "Demonstra\xE7\xE3o" : "Modo local";
    return fe`<span class=${"conexao conexao-" + tom} title=${s2.modo === "local" ? "Os dados ficam s\xF3 neste navegador" : txt}><i></i>${txt}</span>`;
  }
  function App() {
    const s2 = useStore(), u2 = useUi();
    const fixo = Y(() => {
      const m2 = new URLSearchParams(location.search).get("modo");
      return m2 === "escritorio" || m2 === "codigos" ? "escritorio" : m2 === "painel" ? m2 : null;
    }, []);
    const [areaEsc, setArea] = G(pref.ler("area", null));
    const area = fixo || (s2.user ? areaEsc : "escritorio");
    const [telaE, setTelaE] = G("espera"), [telaP, setTelaP] = G("codigos");
    const [tema, trocarTema] = useTema();
    const [cortina, setCortina] = G(true);
    J(() => {
      const t2 = setTimeout(() => setCortina(false), semMovimento() ? 0 : 1250);
      return () => clearTimeout(t2);
    }, []);
    const it = s2.itens;
    const n2 = Y(() => {
      const pend = it.filter((i2) => i2.status === "pendente");
      return {
        espera: pend.filter((i2) => !faltaFoto(i2)).length,
        semFoto: it.filter((i2) => i2.status === "respondido" && faltaFoto(i2)).length,
        pendFotoE: it.filter((i2) => pendencia(i2) && i2.status !== "rascunho").length,
        semFotoP: it.filter((i2) => i2.status === "respondido" && faltaFoto(i2)).length,
        pendP: it.filter(pendencia).length,
        atrasadas: it.filter(atrasada).length,
        aguardando: it.filter((i2) => i2.status === "respondido" && !i2.enviadoSite && !i2.enviadoAtacado).length,
        hoje: it.filter((i2) => i2.status === "feito" && ehHoje(i2.feitoEm)).length,
        fila: it.filter((i2) => ["rascunho", "pendente", "naosei"].includes(i2.status) && !faltaFoto(i2)).length,
        rascunhos: it.filter((i2) => i2.status === "rascunho").length,
        codigos: it.filter((i2) => i2.status === "respondido" && !faltaFoto(i2) && !(i2.enviadoSite && !i2.enviadoAtacado)).length,
        novos: it.filter((i2) => i2.status === "respondido" && i2.visto === false && !faltaFoto(i2)).length,
        pendFotoP: it.filter((i2) => faltaFoto(i2) && i2.status !== "feito").length,
        conferir: it.filter((i2) => faltaFoto(i2) && i2.fotosEnviadas && i2.status !== "feito").length,
        lembretes: it.filter((i2) => i2.status === "respondido" && i2.enviadoSite && !i2.enviadoAtacado).length,
        cores: it.filter(faltaCor).length,
        pendTotal: pend.length
      };
    }, [it]);
    const telasE = [
      { id: "espera", rotulo: "Esperando c\xF3digo", curto: "Esperando c\xF3digo", ico: "relogio", n: n2.espera },
      { id: "semfoto", rotulo: "Faltam s\xF3 as fotos", curto: "Faltam fotos", ico: "foto", n: n2.semFoto },
      { id: "pend", rotulo: "Pend\xEAncias", ico: "alerta", n: n2.pendFotoE, alerta: n2.pendFotoE > 0 }
    ];
    const telasP = [
      { id: "novo", rotulo: "Novo produto", curto: "Novo", ico: "mais", destaque: true },
      { id: "espera", rotulo: "Esperando c\xF3digo", curto: "Falta preencher", ico: "relogio", n: n2.fila },
      { id: "codigos", rotulo: "C\xF3digos recebidos", curto: "C\xF3digos recebidos", ico: "etiqueta", n: n2.codigos, alerta: n2.novos > 0 },
      { id: "semfoto", rotulo: "Faltam s\xF3 as fotos", curto: "Faltam fotos", ico: "foto", n: n2.semFotoP, alerta: n2.semFotoP > 0 },
      { id: "pend", rotulo: "Pend\xEAncias", ico: "alerta", n: n2.pendP, alerta: n2.pendP > 0 },
      { id: "lembretes", rotulo: "Lembretes do Atacado", curto: "Atacado", ico: "sino", n: n2.lembretes },
      { id: "cores", rotulo: "Com observa\xE7\xE3o", curto: "Com observa\xE7\xE3o", ico: "cores", n: n2.cores, alerta: n2.cores > 0 },
      { id: "hoje", rotulo: "Feitos hoje", curto: "Hoje", ico: "check", n: n2.hoje },
      { id: "hist", rotulo: "Hist\xF3rico", ico: "historico" },
      { id: "config", rotulo: "Configura\xE7\xF5es", curto: "Ajustes", ico: "engrenagem", fora: true }
    ];
    const logado = area === "painel" && s2.user;
    const telas = area === "escritorio" ? telasE : logado ? telasP : [];
    const tela = area === "escritorio" ? telaE : telaP;
    const ir = (id) => transicao(() => {
      ui.buscaInicial = "";
      (area === "escritorio" ? setTelaE : setTelaP)(id);
      scrollTo({ top: 0 });
    });
    const irPara = (alvo, ehItem) => {
      if (!ehItem) return ir(alvo);
      const i2 = alvo;
      ui.buscaInicial = i2.ref;
      const destino = area === "escritorio" ? i2.status === "pendente" || i2.status === "naosei" ? faltaFoto(i2) ? "pend" : "espera" : "semfoto" : faltaCor(i2) ? "cores" : i2.status === "feito" ? "hist" : faltaFoto(i2) ? temCod(i2) ? "semfoto" : "pend" : i2.status === "respondido" ? i2.enviadoSite && !i2.enviadoAtacado ? "lembretes" : "codigos" : "espera";
      transicao(() => (area === "escritorio" ? setTelaE : setTelaP)(destino));
    };
    const escolher = (a2) => transicao(() => {
      setArea(a2);
      pref.gravar("area", a2);
    });
    J(() => {
      const qt = area === "escritorio" ? n2.pendTotal : area === "painel" ? n2.novos : 0;
      document.title = (qt ? `(${qt}) ` : "") + "C\xF3digos das Fotos \xB7 Cal\xE7ados 24h";
    }, [area, n2.pendTotal, n2.novos]);
    J(() => {
      const f2 = (tipo, i2) => {
        const som = pref.ler("som", true);
        if (area === "escritorio" && tipo === "chegou-produto") {
          ui.aviso(`Produto novo: ${i2.marca} ${i2.ref}`, "info");
          som && bip(740);
          notificar("Produto novo esperando c\xF3digo", `${i2.marca} ${i2.ref}`);
        }
        if (area === "escritorio" && tipo === "no-site") ui.aviso(`${i2.marca} ${i2.ref} j\xE1 est\xE1 no site`);
        if (area === "painel" && tipo === "chegou-codigo") {
          ui.aviso(`C\xF3digo de ${i2.marca} ${i2.ref}: ${codTxt(i2)}`, "info");
          som && bip(980);
          notificar("C\xF3digo novo recebido", `${i2.marca} ${i2.ref} \u2014 ${codTxt(i2)}`);
        }
        if (area === "painel" && tipo === "fotos-enviadas") ui.aviso(`As fotos de ${i2.marca} ${i2.ref} foram enviadas. Confira o recebimento.`, "info");
      };
      s2.eventos.add(f2);
      return () => s2.eventos.delete(f2);
    }, [area]);
    J(() => {
      if (s2.erro) ui.aviso(s2.erro, "erro");
    }, [s2.erro]);
    J(() => {
      const k2 = (e2) => {
        const digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(e2.target.tagName);
        if ((e2.ctrlKey || e2.metaKey) && e2.key.toLowerCase() === "k") {
          e2.preventDefault();
          ui.paleta = !ui.paleta;
          ui.avisar();
          return;
        }
        if (e2.key === "/" && !digitando && !ui.dialogo && !ui.zoom) {
          const b2 = document.querySelector("[data-busca]");
          if (b2) {
            e2.preventDefault();
            b2.focus();
            b2.select();
          }
        }
        if (e2.key === "Escape" && digitando && e2.target.matches("[data-busca]")) e2.target.blur();
      };
      addEventListener("keydown", k2);
      return () => removeEventListener("keydown", k2);
    }, []);
    const nPend = area === "escritorio" ? n2.pendFotoE : n2.pendP;
    const contadores = area === "escritorio" ? [["esperando c\xF3digo", n2.espera, "laranja", "espera"], ["faltam s\xF3 as fotos", n2.semFoto, "azul", "semfoto"], ["pend\xEAncias sem c\xF3digo", n2.pendFotoE, "amarelo", "pend"]] : [["aguardando c\xF3digo", it.filter((i2) => i2.status === "pendente").length, "laranja", "espera"], ["c\xF3digos para publicar", n2.codigos, "verde", "codigos"], ["faltam s\xF3 as fotos", n2.semFotoP, "azul", "semfoto"], ["pend\xEAncias sem c\xF3digo", n2.pendP, "amarelo", "pend"]];
    return fe`
    ${cortina && fe`<div class="cortina" aria-hidden="true">${[0, 1, 2, 3, 4].map((k2) => fe`<i style=${`animation-delay:${k2 * 70}ms`}></i>`)}<b>Códigos das Fotos</b></div>`}
    ${!s2.online && fe`<div class="faixa faixa-fora"><${Ico} n="wifi" s=${16}/> Este aparelho está sem internet. O que você fizer agora pode não ser salvo.</div>`}
    ${s2.modo === "demo" && fe`<div class="faixa faixa-demo">Demonstração com dados fictícios — nada do que você fizer aqui é salvo.</div>`}
    ${s2.modo === "local" && s2.usoLocal > 0.7 && fe`<div class="faixa faixa-fora"><${Ico} n="alerta" s=${16}/> O armazenamento deste navegador está ${Math.round(s2.usoLocal * 100)}% cheio. Faça um backup e apague itens antigos.</div>`}
    ${!s2.pronto ? fe`<div class="carregando"><span></span><p>Abrindo a fila…</p></div>` : !area ? fe`<${Entrada} escolher=${escolher} numeros=${n2}/>` : fe`
      <header class="topo">
        <button class="marca-nome" onClick=${() => !fixo && s2.user && transicao(() => {
      setArea(null);
      pref.gravar("area", null);
    })} disabled=${!!fixo || !s2.user} title=${fixo || !s2.user ? "" : "Trocar de \xE1rea"}><i class="marca-ponto"></i>Códigos das Fotos</button>
        <span class="logo24 logo24-topo" role="img" aria-label="Calçados 24h"><b>Calçados</b><i>24h</i></span>
        ${!fixo && s2.user && fe`<div class="troca" role="tablist">
          <button class=${area === "escritorio" ? "on" : ""} onClick=${() => escolher("escritorio")}>Preencher códigos</button>
          <button class=${area === "painel" ? "on" : ""} onClick=${() => escolher("painel")}>Meu painel</button>
          <span class="troca-fundo" style=${`transform:translateX(${area === "painel" ? 100 : 0}%)`}></span></div>`}
        <div class="topo-fim">
          <button class="busca-geral" onClick=${() => {
      ui.paleta = true;
      ui.avisar();
    }}><${Ico} n="busca" s=${16}/><span>Buscar</span><kbd>Ctrl K</kbd></button>
          <${Conexao}/>
          <button class=${"tema tema-" + tema} onClick=${trocarTema} role="switch" aria-checked=${tema === "escuro"} aria-label="Trocar tema claro ou escuro" title=${tema === "claro" ? "Mudar para o tema escuro" : "Mudar para o tema claro"}><span class="tema-lado"><${Ico} n="sol" s=${16}/><em>Claro</em></span><span class="tema-lado"><${Ico} n="lua" s=${16}/><em>Escuro</em></span><i></i></button>
          ${logado && fe`<button class=${cx("bt-ico", telaP === "config" && "bt-ico-on")} onClick=${() => ir("config")} aria-label="Configurações" title="Configurações"><${Ico} n="engrenagem"/></button>`}
          ${logado && fe`<button class="usuario" onClick=${async () => {
      if (await ui.perguntar({ titulo: "Sair do painel?", texto: `Voc\xEA est\xE1 como ${s2.user.usuario}.`, confirmar: "Sair" })) s2.sair();
    }} title="Sair"><span>${(s2.user.usuario || "?")[0].toUpperCase()}</span><${Ico} n="sair" s=${16}/></button>`}
        </div>
      </header>
      ${(area === "escritorio" || logado) && fe`<section class="placar" aria-label="Resumo" style=${`--n:${contadores.length}`}>${contadores.map(([r2, v2, c2, alvo]) => !alvo ? fe`<div class=${"placar-item placar-" + c2}><b><${Rola} v=${v2}/></b><span>${r2}</span></div>` : fe`<button class=${cx("placar-item placar-" + c2, tela === alvo && "on")} onClick=${() => ir(alvo)} title=${"Abrir: " + r2}><b><${Rola} v=${v2}/></b><span>${r2}</span><i class="placar-ir"><${Ico} n="seta" s=${16}/></i></button>`)}</section>`}
      ${(area === "escritorio" || logado) && nPend > 0 && tela !== "pend" && fe`<button class="alerta-pend" onClick=${() => ir("pend")}>
        <span class="alerta-pend-ico"><${Ico} n="alerta" s=${20} w=${2}/></span>
        <span class="alerta-pend-txt"><b><${Rola} v=${nPend}/> ${nPend === 1 ? "pend\xEAncia sem c\xF3digo" : "pend\xEAncias sem c\xF3digo"}</b><small>${[nPend - n2.atrasadas > 0 && `${nPend - n2.atrasadas} ${nPend - n2.atrasadas === 1 ? "falta" : "faltam"} fotos e c\xF3digo`, n2.atrasadas > 0 && `${n2.atrasadas} com as fotos aqui, ${n2.atrasadas === 1 ? "falta" : "faltam"} s\xF3 o c\xF3digo`].filter(Boolean).join(" \xB7 ")}</small></span>
        <span class="alerta-pend-ir">Ver pendências <${Ico} n="seta" s=${16}/></span>
      </button>`}
      <main class="palco" key=${area}>
        <${Protecao} key=${area + tela}>${area === "escritorio" ? fe`<${Escritorio} tela=${telaE} ir=${ir}/>` : logado ? fe`<${Painel} tela=${telaP} ir=${ir} n=${n2}/>` : fe`<${Login}/>`}</${Protecao}>
      </main>
      ${telas.length > 0 && fe`<${Doca} telas=${telas.filter((t2) => !t2.fora)} tela=${tela} ir=${ir}/>`}
      <${Paleta} telas=${telas} irPara=${irPara} soCodigos=${area === "escritorio"}/>`}
    <${Ampliacao}/><${Dialogo}/><${Avisos}/>`;
  }
  ligarEfeitos();
  store.iniciar();
  M(fe`<${App}/>`, document.getElementById("app"));
})();
