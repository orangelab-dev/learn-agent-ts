# 14. Latency Diagnostics

运行：

```bash
pnpm lesson:14
```

## 本课目标

学习回答慢时怎么先定位，而不是直接换模型或乱改 prompt。

## 观察代码

文件：`src/lessons/14-latency-diagnostics.ts`

重点看：

- `performance.now()`：记录端到端耗时。
- `result.runContext.usage`：查看模型请求次数和 token 数。
- `result.newItems`：查看有没有工具调用、调用了几次。
- 两个慢工具：模拟真实项目里的数据库、搜索、HTTP API。

## 排查顺序

1. 看端到端耗时：用户实际等了多久。
2. 看模型请求次数：handoff、tool loop 会让请求变多。
3. 看工具耗时：慢的不一定是模型，也可能是外部系统。
4. 看 token：输入太长、输出太长都会慢。
5. 看是否能 streaming：不能减少总耗时，但能减少首字等待感。

## 调优动作

- 缩短 instructions 和上下文。
- 减少不必要工具调用。
- 给工具加超时和缓存。
- 限制 `maxTokens`。
- 对长回答使用 streaming。
