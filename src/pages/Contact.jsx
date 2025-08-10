function Contact() {
  return (
    <main className="p-4">
      <h2 className="text-xl font-bold">お問い合わせ</h2>
      <form className="mt-4 space-y-4">
        <input type="text" placeholder="お名前" className="border p-2 w-full" />
        <textarea placeholder="メッセージ" className="border p-2 w-full" />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2">送信</button>
      </form>
    </main>
  );
}
export default Contact