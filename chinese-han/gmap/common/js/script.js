//
// スマートフォンかどうか判断して、スマートフォンの場合のみ処理。
//
if (IsSmartPhone())
{
    $(function()
    {
      $('body').find('[data-sp-href]').each(function()
      {
          $(this).attr('href', $(this).attr('data-sp-href'));
      });
    });
}
function IsSmartPhone()
{
  var media =
  [
    'iPhone',
    'Windows Phone',
    'Android'
  ];
  var pattern = new RegExp(media.join('|'), 'i'); //デバイスの種類を正規表現にする。
  return pattern.test(navigator.userAgent); //ユーザーエージェントにデバイスが含まれるかを調べる。
}